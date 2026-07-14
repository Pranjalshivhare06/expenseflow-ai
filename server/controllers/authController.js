const db = require("../database/database");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const {validationResult} = require("express-validator");
const register = async (req,res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            errors: errors.array()
        })
    }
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

const login = (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            success: false,
            errors: errors.array()
        })
    }
    const {email, password} = req.body;
    const query = `
        SELECT * FROM users
        where email = ?
    `;
    db.get(query, [email], async (err, user) => {
        console.log("User from DB:", user);

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }
        if(!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        
        
        const isMatch = await bcrypt.compare(password, user.password);
        console.log("Password Mactch, ", isMatch);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn:"7d"
            }
        )
        res.json({
            success:true,
            token
        })
    });

}

const profile = (req, res) => {
    res.json({
        success: true,
        user: req.user
    });
}
module.exports = {
    register,
    login,
    profile
};