const express = require("express");
const app = express();

app.use(express.json());

const userRouter = require("./routes/userRoutes");  
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
    res.send("Server Created");
});

module.exports = app;