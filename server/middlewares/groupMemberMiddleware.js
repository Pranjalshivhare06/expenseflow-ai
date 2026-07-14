const db = require("../database/database");

const isGroupMember = (req, res, next) => {

    const groupId = req.params.id || req.params.groupId;
    const userId = req.user.id;

    const query = `
        SELECT *
        FROM group_members
        WHERE group_id = ? AND user_id = ?
    `;

    db.get(query, [groupId, userId], (err, member) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (!member) {
            return res.status(403).json({
                success: false,
                message: "You are not a member of this group"
            });
        }

        req.groupMember = member;

        next();

    });

};

module.exports = isGroupMember;