const sqlite3 = require("sqlite3").verbose();

//open
const db = new sqlite3.Database("./database/expenseflow.db", (err) => {
    if (err) {
        console.log("Database connection failed: ", err.message);
    } else {
        console.log("Connected to SQLite database");
        createTables();
    }
});



function createTables(){
    db.serialize(() => {
        //Users table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            password TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
            )
        `, (err) => {
            if(err){
                console.log("Users table error:", err.message);
            } else {
                console.log("User table is ready.");
            }
        });

        //Group table
        db.run(`
            CREATE TABLE IF NOT EXISTS groups (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                description TEXT,
                invite_code TEXT NOT NULL UNIQUE,
                created_by INTEGER NOT NULL,
                created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

                FOREIGN KEY(created_by)
                REFERENCES users(id)
            )
        `, (err) => {
            if (err) {
                console.log("Groups table error:", err.message);
            } else {
                console.log("✅ Groups table is ready.");
            }
        });

         // Group Members Table
        db.run(`
            CREATE TABLE IF NOT EXISTS group_members (
                id INTEGER PRIMARY KEY AUTOINCREMENT,

                group_id INTEGER NOT NULL,

                user_id INTEGER NOT NULL,

                role TEXT DEFAULT 'member',

                joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,

                FOREIGN KEY(group_id)
                REFERENCES groups(id),

                FOREIGN KEY(user_id)
                REFERENCES users(id),

                UNIQUE(group_id, user_id)
            )
        `, (err) => {
            if (err) {
                console.log("Group Members table error:", err.message);
            } else {
                console.log("✅ Group Members table is ready.");
            }
        });

        //expense table
        db.run(`
        CREATE TABLE IF NOT EXISTS expenses (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            group_id INTEGER NOT NULL,

            paid_by INTEGER NOT NULL,

            title TEXT NOT NULL,

            amount REAL NOT NULL,

            split_type TEXT DEFAULT 'equal',

            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(group_id)
                REFERENCES groups(id),

            FOREIGN KEY(paid_by)
                REFERENCES users(id)

            )
        `);

        //expense participant table 
        db.run(`
        CREATE TABLE IF NOT EXISTS expense_participants (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            expense_id INTEGER NOT NULL,

            user_id INTEGER NOT NULL,

            amount_owed REAL NOT NULL,

            is_settled INTEGER DEFAULT 0,

            settled_at DATETIME,

            FOREIGN KEY(expense_id)
                REFERENCES expenses(id),

            FOREIGN KEY(user_id)
                REFERENCES users(id)

            )
        `);


    })
}

module.exports = db;