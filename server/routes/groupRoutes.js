const express = require("express");
const router = express.Router();
const authenticate = require("../middlewares/authMiddleware");
const {createGroup, joinGroup, getMyGroups, getGroupDetails, getGroupMembers} = require("../controllers/groupController");
const isGroupMember = require("../middlewares/groupMemberMiddleware");
const {
    createGroupValidation,
    joinGroupValidation
} = require("../validations/groupValidation");

router.post("/", authenticate, createGroupValidation, createGroup);
router.post("/join", authenticate, joinGroupValidation, joinGroup);
router.get("/", authenticate, getMyGroups);
router.get(
    "/:groupId/members",
    authenticate,
    getGroupMembers
);
router.get(
    "/:groupId",
    authenticate,
    (req, res, next) => {
        console.log("Reached group route", req.params.groupId);
        next();
    },
    isGroupMember,
    getGroupDetails
);

module.exports = router;