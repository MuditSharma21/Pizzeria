import express from "express";
import Ingredient from "../models/Ingredient";

const router = express.Router()

router.get("/", async(_req, res) => {
    try {
        const ingredients = await Ingredient.find()
        res.json(ingredients)
    } catch (error) {
       res.status(500).json({ message: "Failed to retrieve ingredients" }) 
    }
})

export default router