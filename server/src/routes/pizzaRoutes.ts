import express from "express";
import Pizza from "../models/Pizza";

const router = express.Router()

router.get("/", async(_req, res) => {
    try {
        const pizzas = await Pizza.find()
        res.json(pizzas)
    } catch (error) {
       res.status(500).json({ message: "Failed to retrieve pizzas" }) 
    }
})

export default router