const db = require("../database/database");

const generateInviteCode =
require("../utils/generateInviteCode");

const { validationResult } =
require("express-validator");

const groupService = require("../services/groupService");

const createGroup = async (req, res) => {
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    const {name, description} = req.body;

    const created_by = req.user.id;
    const inviteCode = generateInviteCode();

    const groupQuery = `
        INSERT INTO groups(name, description, invite_code, created_by)
        VALUES (?,?,?,?)
    `;

    db.run(
        groupQuery,
        [name, description, inviteCode, created_by], 
        function (err) {
            if (err) {
                return res.status(500).json({
                    success: false,
                    Message: err.message
                });
            }

            const groupId = this.lastID;

            const memberQuery = `
                INSERT INTO group_members(group_id, user_id, role)
                VALUES (?,?,?)
            `;

            db.run(
                memberQuery,
                [groupId, created_by, "admin"],
                function (err) {
                    if (err) {
                        return res.statu(500).json({
                            success: false,
                            message: err.message
                        });
                    }

                    res.status(201).json({
                        success: true,
                        message: "Group created successfully",
                        groupId,
                        inviteCode
                    })
                }
            )
        }
    )
};

const joinGroup = (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }

    const { inviteCode } = req.body;

    const userId = req.user.id;

    const findGroupQuery = `
        SELECT * FROM groups
        WHERE invite_code = ?
    `;

    db.get(findGroupQuery, [inviteCode], (err, group) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (!group) {
            return res.status(404).json({
                success: false,
                message: "Invalid invite code"
            });
        }

        const checkMemberQuery = `
            SELECT *
            FROM group_members
            WHERE group_id = ? AND user_id = ?
        `;

        db.get(checkMemberQuery, [group.id, userId], (err, member) => {

            if (member) {
                return res.status(400).json({
                    success: false,
                    message: "You are already a member of this group"
                });
            }

            const insertQuery = `
                INSERT INTO group_members(group_id, user_id)
                VALUES (?, ?)
            `;

            db.run(insertQuery, [group.id, userId], function (err) {

                if (err) {
                    return res.status(500).json({
                        success: false,
                        message: err.message
                    });
                }

                res.json({
                    success: true,
                    message: "Joined group successfully"
                });

            });

        });

    });

};

const getMyGroups = (req, res) => {

    const userId = req.user.id;

    const query = `
        SELECT
            g.id,
            g.name,
            g.description,
            g.invite_code,
            gm.role,
            g.created_at
        FROM groups g
        INNER JOIN group_members gm
            ON g.id = gm.group_id
        WHERE gm.user_id = ?
        ORDER BY g.created_at DESC
    `;

    db.all(query, [userId], (err, groups) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            groups
        });

    });

};

const getGroupDetails = async (req, res) => {

    const groupId = req.params.groupId;
    console.log("Received groupId:", groupId);

    const groupQuery = 
    // `
    //     SELECT
    //         id,
    //         name,
    //         description,
    //         created_by,
    //         created_at
    //     FROM groups
    //     WHERE id = ?
    // `;

    `SELECT
        g.id,
        g.name,
        g.invite_code,
        COUNT(gm.user_id) AS memberCount
    FROM groups g
    LEFT JOIN group_members gm
    ON gm.group_id = g.id
    WHERE g.id = ?
    GROUP BY g.id`;

    db.get(groupQuery, [groupId], (err, group) => {

        if (err) {
            console.log("DB Error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (!group) {
            return res.status(404).json({
                success:false,
                message:"Group not found"
            });
        }

        const membersQuery = `
            SELECT
                u.id,
                u.name,
                u.email,
                gm.role
            FROM users u
            INNER JOIN group_members gm
                ON u.id = gm.user_id
            WHERE gm.group_id = ?
        `;

        db.all(membersQuery, [groupId], (err, members) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                group,
                members
            });

        });

    });

};

const getGroupMembers = async (req, res) => {

    try {

        const result = await groupService.getGroupMembers(
            req.params.groupId,
            req.user.id
        );

        res.json(result);

    }

    catch (err) {

        res.status(400).json({
            success: false,
            message: err.message
        });

    }

};

module.exports = {
    createGroup,
    joinGroup,
    getMyGroups,
    getGroupDetails,
    getGroupMembers
};