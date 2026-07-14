const express = require("express");

const router = express.Router();

const authenticate = require("../middlewares/authMiddleware");

const {
    createExpense, getGroupExpenses, deleteExpense
} = require("../controllers/expenseController");

const { createExpenseValidation } = require("../validations/expenseValidation");

router.post(
    "/",
    authenticate,
    createExpenseValidation,
    createExpense
);

router.get(
    "/group/:groupId",
    authenticate,
    getGroupExpenses
);

router.delete(
    "/:expenseId",
    authenticate,
    deleteExpense
);

module.exports = router;