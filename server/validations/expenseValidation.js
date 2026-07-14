const { body } = require("express-validator");

const createExpenseValidation = [

    body("groupId")
        .isInt()
        .withMessage("Group ID is required"),

    body("title")
        .trim()
        .notEmpty()
        .withMessage("Title is required"),

    body("amount")
        .isFloat({ gt: 0 })
        .withMessage("Amount must be greater than zero"),

    body("participants")
    .optional()
    .isArray()
    .withMessage("Participants must be an array")

];

module.exports = {
    createExpenseValidation
};