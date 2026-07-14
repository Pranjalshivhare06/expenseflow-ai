const { run, get, all } = require("../database/sqlite");
const crypto = require("crypto");

const createGroup = async (name, userId) => {

    const inviteCode = crypto
        .randomBytes(3)
        .toString("hex")
        .toUpperCase();

    const result = await run(
        `
        INSERT INTO groups(name, invite_code)
        VALUES(?,?)
        `,
        [name, inviteCode]
    );

    await run(
        `
        INSERT INTO group_members(group_id, user_id)
        VALUES(?,?)
        `,
        [result.id, userId]
    );

    return {
        success: true,
        message: "Group created successfully",
        group: {
            id: result.id,
            name,
            invite_code: inviteCode
        }
    };
};

const joinGroup = async (inviteCode, userId) => {

    const group = await get(
        `
        SELECT *
        FROM groups
        WHERE invite_code = ?
        `,
        [inviteCode]
    );

    if (!group) {
        throw new Error("Invalid invite code");
    }

    const alreadyMember = await get(
        `
        SELECT *
        FROM group_members
        WHERE group_id = ?
        AND user_id = ?
        `,
        [group.id, userId]
    );

    if (alreadyMember) {
        throw new Error("Already a member of this group");
    }

    await run(
        `
        INSERT INTO group_members(group_id,user_id)
        VALUES(?,?)
        `,
        [group.id, userId]
    );

    return {
        success: true,
        message: "Joined group successfully"
    };
};

const getMyGroups = async (userId) => {

    const groups = await all(
        `
        SELECT
            g.id,
            g.name,
            g.invite_code
        FROM groups g

        INNER JOIN group_members gm
            ON gm.group_id = g.id

        WHERE gm.user_id = ?

        ORDER BY g.name
        `,
        [userId]
    );

    return {
        success: true,
        groups
    };
};

const getGroupDetails = async (groupId, userId) => {

    const member = await get(
        `
        SELECT *
        FROM group_members
        WHERE group_id = ?
        AND user_id = ?
        `,
        [groupId, userId]
    );

    if (!member) {
        throw new Error("You are not a member of this group");
    }

    const group = await get(
        `
        SELECT
            g.id,
            g.name,
            g.invite_code,
            COUNT(gm.user_id) AS memberCount
        FROM groups g

        LEFT JOIN group_members gm
            ON gm.group_id = g.id

        WHERE g.id = ?

        GROUP BY g.id
        `,
        [groupId]
    );

    return {
        success: true,
        group
    };
};

const getGroupMembers = async (groupId, userId) => {

    const member = await get(
        `
        SELECT *
        FROM group_members
        WHERE group_id = ?
        AND user_id = ?
        `,
        [groupId, userId]
    );

    if (!member) {
        throw new Error("You are not a member of this group");
    }

    const members = await all(
        `
        SELECT
            u.id,
            u.name
        FROM users u

        INNER JOIN group_members gm
            ON gm.user_id = u.id

        WHERE gm.group_id = ?

        ORDER BY u.name
        `,
        [groupId]
    );

    return {
        success: true,
        members
    };
};

module.exports = {
    createGroup,
    joinGroup,
    getMyGroups,
    getGroupDetails,
    getGroupMembers

};