const { run, get } = require("../database/sqlite");
const SPLIT_TYPES =
require("../constants/splitTypes");
const {all} = require("../database/sqlite");
const {getIO} = require("../socket/socket");

const createExpense = async (data, user) => {
    let {
        groupId,
        title,
        amount,
        participants
    } = data;

    const paidBy = user.id;

    // Business logic goes here
    
    const member = await get(
        `
        SELECT *
        FROM group_members
        WHERE group_id = ? AND user_id = ?
        `,
        [groupId, paidBy]
    );

    if (!member) {
        throw new Error("You are not a member of this group");
    }

    for (const participant of participants) {

        const exists = await get(
            `
            SELECT *
            FROM group_members
            WHERE group_id = ? AND user_id = ?
            `,
            [groupId, participant]
        );

        if (!exists) {
            throw new Error(
                `User ${participant} is not a member of this group`
            );
        }
    }

    if (!participants || participants.length === 0) {
        participants = [paidBy];
    }

    const share = Number(
        (amount / participants.length).toFixed(2)
    );
    let expenseId;

    try {
        //Start transaction
        await run("BEGIN TRANSACTION");

        // Insert Expense
        const expenseResult = await run(
            `
            INSERT INTO expenses(
                group_id,
                paid_by,
                title,
                amount,
                split_type
            )
            VALUES(?,?,?,?,?)
            `,
            [
                groupId,
                paidBy,
                title,
                amount,
                SPLIT_TYPES.EQUAL
            ]
        );
        expenseId = expenseResult.id;

        //insert Participant
        for (const participant of participants) {

            await run(
                `
                INSERT INTO expense_participants(
                    expense_id,
                    user_id,
                    amount_owed
                )
                VALUES(?,?,?)
                `,
                [
                    expenseId,
                    participant,
                    share
                ]
            );

        }

        await run("COMMIT");

    } catch (err) {
        await run("ROLLBACK");
        throw err;
    }

    const io = getIO();
    io.to(`group-${groupId}`).emit("expense-added", {
        expenseId, 
        groupId,
        title, 
        amount,
        paidBy
    })

    return {
    success: true,
    message: "Expense added successfully",
    expenseId
    };


};

const deleteExpense = async (expenseId, userId) => {

    const expense = await get(
        `
        SELECT *
        FROM expenses
        WHERE id = ?
        `,
        [expenseId]
    );

    if (!expense) {
        throw new Error("Expense not found");
    }

    if (expense.paid_by !== userId) {
        throw new Error("Only the creator can delete this expense");
    }

    try {

        await run("BEGIN TRANSACTION");

        await run(
            `
            DELETE FROM expense_participants
            WHERE expense_id = ?
            `,
            [expenseId]
        );

        await run(
            `
            DELETE FROM expenses
            WHERE id = ?
            `,
            [expenseId]
        );

        await run("COMMIT");

    }
    catch(err){

        await run("ROLLBACK");

        throw err;

    }

    const io = getIO();
    io.to(`group-${expense.group_id}`).emit("expense-deleted", {
        expenseId,
        groupId: expense.groupId 
    })
    return{

        success:true,

        message:"Expense deleted successfully"

    };

};

const getGroupExpenses = async (groupId, userId) => {

    console.log("Group ID:", groupId);
    console.log("User ID:", userId);

    // Verify membership
    const member = await get(
        `
        SELECT *
        FROM group_members
        WHERE group_id = ? AND user_id = ?
        `,
        [groupId, userId]
    );

    if (!member) {
        throw new Error("You are not a member of this group");
    }

    const expenses = await all(
        `
        SELECT
            e.id,
            e.title,
            e.amount,
            e.split_type,
            e.created_at,
            u.id AS paid_by_id,
            u.name AS paid_by
        FROM expenses e
        JOIN users u
            ON e.paid_by = u.id
        WHERE e.group_id = ?
        ORDER BY e.created_at DESC
        `,
        [groupId]
    );

    return {
        success: true,
        expenses
    };
};

module.exports = {
    createExpense,
    deleteExpense,
    getGroupExpenses
};