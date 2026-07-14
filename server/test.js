const { get } = require("./database/sqlite");

async function test() {

    const user = await get(
        "SELECT * FROM users LIMIT 1"
    );

    console.log(user);

}

test();