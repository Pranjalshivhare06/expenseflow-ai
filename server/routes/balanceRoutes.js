const express = require("express");

const router = express.Router();

const authenticate = require("../middlewares/authMiddleware");

const {
    getBalances
} = require("../controllers/balanceController");

router.get(
    "/:groupId",
    authenticate,
    getBalances
);

module.exports = router;