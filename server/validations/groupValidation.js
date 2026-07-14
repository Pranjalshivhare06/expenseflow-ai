const {body} = require("express-validator");

const createGroupValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Group name is required")
        .isLength({ min: 3 })
        .withMessage("Group name must be at least 3 characters"),

    body("description")
        .optional()
        .trim()
];

const joinGroupValidation = [
    body("inviteCode")
        .trim()
        .notEmpty()
        .withMessage("Invite code is required")
];

module.exports = {
    createGroupValidation,
    joinGroupValidation
};