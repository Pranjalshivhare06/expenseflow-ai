const { get, all } =
require("../database/sqlite");

const getBalances = async (
    groupId,
    userId
    ) => {

    // Step 1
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
    // Step 2
    // Calculate Paid
    const paidData = await all(
        `
        SELECT 
        u.id,
        u.name,
        COALESCE(SUM(e.amount), 0) AS totalPaid
        FROM users u

        INNER JOIN group_members gm
        ON gm.user_id = u.id

        LEFT JOIN expenses e
        ON e.paid_by = u.id
        AND e.group_id = gm.group_id

        WHERE gm.group_id = ?

        GROUP BY u.id

        ORDER BY u.name
        `,
        [groupId]
    );

    console.log(paidData);
        
    // Step 3
    // Calculate Owed
    const owedData = await all(
        // `
        // SELECT
        //     u.id,
        //     u.name,
        //     COALESCE(SUM(ep.amount_owed), 0) AS totalOwed
        // FROM users u

        // INNER JOIN group_members gm
        //     ON gm.user_id = u.id

        // LEFT JOIN expense_participants ep
        //     ON ep.user_id = u.id

        // LEFT JOIN expenses e
        //     ON e.id = ep.expense_id
        //     AND e.group_id = gm.group_id

        // WHERE gm.group_id = ?

        // GROUP BY u.id

        // ORDER BY u.name
        // `,
        `
        SELECT
            u.id,
            u.name,
            COALESCE(SUM(ep.amount_owed),0) AS totalOwed
        FROM expense_participants ep

        JOIN expenses e
            ON e.id = ep.expense_id

        JOIN users u
            ON u.id = ep.user_id

        WHERE e.group_id = ?

        GROUP BY u.id, u.name;
        `,
        [groupId]
    );
    
    console.log("OwnedData---", owedData);
    // Step 4
    // Merge
    const balances = paidData.map(user => {

        const owed = owedData.find(
            x => x.id === user.id
        );

        const totalPaid = Number(user.totalPaid);

        const totalOwed = Number(
            owed?.totalOwed || 0
        );

        return {

            userId: user.id,

            name: user.name,

            paid: totalPaid,

            owed: totalOwed,

            balance: Number(
                (totalPaid - totalOwed).toFixed(2)
            )

        };

    });
    // Step 5
//     // Simplify
//     const creditors = [];
//     const debtors = [];

//     for (const user of balances) {

//         if (user.balance > 0) {

//             creditors.push({
//                 userId: user.userId,
//                 name: user.name,
//                 balance: user.balance
//             });

//         } else if (user.balance < 0) {

//             debtors.push({
//                 userId: user.userId,
//                 name: user.name,
//                 balance: Math.abs(user.balance)
//             });

//         }

//     }

//     //Settlement Algorithm
//     const settlements = [];

//     let debtorIndex = 0;
//     let creditorIndex = 0;

//     while (
//         debtorIndex < debtors.length &&
//         creditorIndex < creditors.length
//     ) {

//         const debtor = debtors[debtorIndex];
//         const creditor = creditors[creditorIndex];

//         const amount = Math.min(
//             debtor.balance,
//             creditor.balance
//         );

//         settlements.push({

//             from: debtor.name,

//             to: creditor.name,

//             amount

//         });

//         debtor.balance -= amount;
//         creditor.balance -= amount;

//         if (debtor.balance === 0) {
//             debtorIndex++;
//         }

//         if (creditor.balance === 0) {
//             creditorIndex++;
//         }

//     }

//     return {

//     success: true,

//     balances,

//     settlements

// };


    // Step 5
// Simplify balances

    const creditors = [];
    const debtors = [];

    balances.forEach(user => {

        if (user.balance > 0.01) {

            creditors.push({
                ...user,
                balance: user.balance
            });

        }

        else if (user.balance < -0.01) {

            debtors.push({
                ...user,
                balance: Math.abs(user.balance)
            });

        }

    });

    const settlements = [];

    let i = 0;
    let j = 0;

    while (i < debtors.length && j < creditors.length) {

        const debtor = debtors[i];
        const creditor = creditors[j];

        const amount = Math.min(
            debtor.balance,
            creditor.balance
        );

        settlements.push({

            from: debtor.name,

            to: creditor.name,

            amount: Number(amount.toFixed(2))

        });

        debtor.balance -= amount;
        creditor.balance -= amount;

        if (debtor.balance < 0.01) i++;

        if (creditor.balance < 0.01) j++;

    }
    return {

        success: true,

        balances,

        settlements

    };
};

module.exports = {
    getBalances
};