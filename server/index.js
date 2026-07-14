const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

require("dotenv").config();
require("./database/database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const userRoutes = require("./routes/userRoutes");
const authRoutes = require("./routes/authRoutes");
const groupRoutes = require("./routes/groupRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const balanceRoutes = require("./routes/balanceRoutes");

app.use("/api/users", userRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/expenses", expenseRoutes);
app.use("/api/balances", balanceRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Expenseflow API is running."
    });
});

const PORT =  8000;
const http = require("http");
const server = http.createServer(app);

const {initializeSocket} = require("./socket/socket");
initializeSocket(server);


server.listen(PORT, () => {
    console.log(
        `Server running on ${PORT}`
    )
})