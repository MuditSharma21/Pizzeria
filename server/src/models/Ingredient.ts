import mongoose from "mongoose";

const ingredientSchema = new mongoose.Schema({
    id: { type: Number, required: true },
    tname: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String, require: true }
})

const Ingredient  = mongoose.model("Ingredient", ingredientSchema)
export type IngredientData = mongoose.InferSchemaType<typeof ingredientSchema>;

export default Ingredient