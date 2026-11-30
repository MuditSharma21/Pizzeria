import express from "express";
import connectDB from "./config/db";
import pizzaRoutes from "./routes/pizzaRoutes";
import ingredientRoutes from "./routes/ingredientRoutes";

const app = express();

app.use("/pizzas", pizzaRoutes)
app.use("/ingredients", ingredientRoutes)

const PORT = 3000;

app.get("/", (req, res) => {
    res.send("Pizzeria backend is running")
})

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);  
    })
}

startServer()
