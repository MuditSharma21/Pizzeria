import mongoose from "mongoose";

const pizzaSchema = new mongoose.Schema({
    id: { type: String, required: true },
    type: { type: String, required: true },
    price: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    description: { type: String, required: true },
    ingredients: { type: [String], required: true },
    topping: { type: [String], required: true }
})

const Pizza = mongoose.model("Pizza", pizzaSchema)
export type PizzaData = mongoose.InferSchemaType<typeof pizzaSchema>;

export default Pizza