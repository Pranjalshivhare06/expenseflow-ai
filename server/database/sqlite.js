const db = require("./database");

function run(query, params = []) {

    return new Promise((resolve, reject) => {

        db.run(query, params, function(err) {

            if (err) {
                return reject(err);
            }

            resolve({
                id: this.lastID,
                changes: this.changes
            });

        });

    });

}

function get(query, params = []) {

    return new Promise((resolve, reject) => {

        db.get(query, params, (err, row) => {

            if (err) {
                return reject(err);
            }

            resolve(row);

        });

    });

}

function all(query, params = []) {

    return new Promise((resolve, reject) => {

        db.all(query, params, (err, rows) => {

            if (err) {
                return reject(err);
            }

            resolve(rows);

        });

    });

}

module.exports = {
    run,
    get,
    all,
    db
};