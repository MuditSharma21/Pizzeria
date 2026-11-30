import mongoose from "mongoose";
import connectDB from "./config/db";
import Pizza from "./models/Pizza";
import pizzas from "./data/pizzas";
import Ingredient from "./models/Ingredient";
import ingredients from "./data/ingredients";

const seedData = async () => {
    try {
        await connectDB()

        await Pizza.bulkWrite(
            pizzas.map((pizza) => ({
                updateOne: {
                    filter: { id: pizza.id },
                    update: { $set: pizza },
                    upsert: true
                }
            }))
        )
        await Ingredient.bulkWrite(
            ingredients.map((ingredient) => ({
                updateOne: {
                    filter: { id: ingredient.id },
                    update: { $set: ingredient },
                    upsert: true
                }
            }))
        )

        console.log("Pizza and ingredient data inserted");
    } catch (error) {
        console.error("Seeding failed", error);
    } finally {
        await mongoose.disconnect()
    }
}

seedData()