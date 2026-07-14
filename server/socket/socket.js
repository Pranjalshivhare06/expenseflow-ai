const { Server } = require("socket.io");

let io;

const initializeSocket = (server) => {

    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            methods: ["GET", "POST"],
            credentials: true
        }
    });

    io.on("connection", (socket) => {

        console.log("✅ User Connected:", socket.id);

        socket.on("join-group", (groupId) => {

            socket.join(`group-${groupId}`);

            console.log(`Socket ${socket.id} joined group-${groupId}`);

        });

        socket.on("disconnect", () => {

            console.log("❌ Disconnected:", socket.id);

        });

    });

};

const getIO = () => io;

module.exports = {
    initializeSocket,
    getIO
};