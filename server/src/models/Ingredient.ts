import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
    id: { type: String, required: true },
    tname: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, require: true }
})

const Ingredient  = mongoose.model("Ingredient", ingredientSchema)

export default Ingredient