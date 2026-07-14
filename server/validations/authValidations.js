const {body}  = require("express-validator");

const registerValidation = [
    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),
    
    body("email")
        .trim()
        .isEmail()
        .withMessage("Valid email required"),
        
    body("password")
        .isLength({min: 6})
        .withMessage("Password should be at least 6 character")

];

const loginValidation = [
    body("email")
        .isEmail()
        .withMessage("Please enter valid email"),
    
    body("password")
        .notEmpty()
        .withMessage("Password is required")
];

module.exports = {
    registerValidation,
    loginValidation
};