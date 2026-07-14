const db = require("../database/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const createUser = async (req,res) => {
    const {name, email, password} = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query =  `
        INSERT INTO users(name, email, password)
        VALUES (?,?,?)
    `;

    db.run(query, [name, email, hashedPassword], function (err) {
        if(err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        };
        res.status(201).json({
            success: true,
            message: "User created successfully",
            userId: this.lastID
        });
    });
};

module.exports = {
    createUser
};