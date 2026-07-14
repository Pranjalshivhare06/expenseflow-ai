const crypto = require("crypto");

function generateInviteCode(length = 8) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let code = "";
    const randomBytes = crypto.randomBytes(length);

    for(let i=0;i<length;i++){
        code += chars[randomBytes[i]%chars.length];
    }
    return code;
}

module.exports = generateInviteCode;