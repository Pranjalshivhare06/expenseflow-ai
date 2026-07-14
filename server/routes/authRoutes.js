// const express = require("express");
// const router = express.Router();

// const {register, login} = require("../controllers/authController");

// router.post("/register", register);

// router.post("/login", login);

// module.exports = router;

const express = require("express");

const router = express.Router();

const {
    register,
    login,
    profile
} = require("../controllers/authController");

const {registerValidation, loginValidation} = require("../validations/authValidations");

const authenticate = require("../middlewares/authMiddleware");

router.post("/register", registerValidation, register);

router.post("/login", loginValidation, login);

router.get("/profile", authenticate, profile); 
module.exports = router;