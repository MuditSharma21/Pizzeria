import express from "express";
import connectDB from "./config/db";

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Pizzeria backend is running")
})

const startServer = async () => {
    await connectDB();
}

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);  
})

startServer()
