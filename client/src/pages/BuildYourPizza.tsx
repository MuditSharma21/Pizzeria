import { useEffect, useState } from "react"
import type { Ingredient } from "../types/Ingredient"
import { getIngredients } from "../services/ingredientServices"
import { useCart } from "../context/CartContext"

function BuildYourPizza () {
    const [ingredients, setIngredients] = useState<Ingredient[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>(() => {
        const savedIngredients = localStorage.getItem("selectedIngredients")

        return savedIngredients ? (JSON.parse(savedIngredients) as Ingredient[]) : [] 
    })
    const { addIngredientsToCart } = useCart()

    const toggleIngredient = (ingredient: Ingredient) => {
        setSelectedIngredients((current) => {
            const alreadySelected = current.some(
                (item) => item.id === ingredient.id
            )

            if (alreadySelected) {
                return current.filter((item) => item.id !== ingredient.id)
            }

            return [...current, ingredient]
        })
    }

    const totalPrice = selectedIngredients.reduce(
        (total, ingredient) => total + ingredient.price, 0
    )

    useEffect(() => {
        const loadIngredients = async () => {
            try {
                const data = await getIngredients()
                setIngredients(data)
            } catch (error) {
                setError("Failed to load ingredients.")
            } finally {
                setLoading(false)
            }
        }

        loadIngredients()
    }, [])

    useEffect(() => {
        localStorage.setItem("selectedIngredients", JSON.stringify(selectedIngredients))
    }, [selectedIngredients])
    
    if (loading) {
        return <p className="container py-4">Loading ingredients...</p>
    }

    if (error) {
        return <p className="container py-4 text-danger">{error}</p>
    }

    
  return (
    <div className="container py-4">
      <h1>Build Your Pizza</h1>

      
      <div className="row">
        {ingredients.map((ingredient) => (
            <div key={ingredient.id} className="col-md-4 mb-3">
                <div className="card h-100">
                    <img 
                        src={ingredient.image}
                        alt={ingredient.tname}
                        className="card-img-top"
                    />
                    
                    <div className="card-body">
                        <h5 className="card-title">
                            {ingredient.tname}
                        </h5>
                        <p className="card-text">
                            ₹{ingredient.price}
                        </p>

                        <button
                            type="button"
                            onClick={() => toggleIngredient(ingredient)}
                            className={`btn ${
                                    selectedIngredients.some((item) =>item.id === ingredient.id) ? "btn-success" : "btn-primary"
                                }`}
                        >
                            {selectedIngredients.some((item) => item.id === ingredient.id) ? "Remove" : "Add"}
                        </button>
                    </div>
                </div>
            </div>
        ))}
      </div>
        <div className="card">
           <div className="card-body">
             <p className="fs-5">Total: ₹{totalPrice}</p>
                <button
                    type="button"
                    onClick={() => addIngredientsToCart(selectedIngredients)}
                    className="btn btn-primary mt-3"
                >
                    Build Your Pizza
                </button>
           </div>
        </div>
    </div>
  )
}

export default BuildYourPizza