import { useEffect, useState } from "react"
import type { Ingredient } from "../types/Ingredient"
import { getIngredients } from "../services/ingredientServices"
import { useCart } from "../context/CartContext"
import type { AlertProps } from "../types/AlertProps"
import Alert from "../components/Alert"

function BuildYourPizza() {
    const [ingredients, setIngredients] = useState<Ingredient[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>(() => {
        const savedIngredients = localStorage.getItem("selectedIngredients")

        return savedIngredients ? (JSON.parse(savedIngredients) as Ingredient[]) : []
    })
    const { addIngredientsToCart, cartIngredients } = useCart()
    const [alerts, setAlerts] = useState<AlertProps[]>([])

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

    const handleBuild = () => {
        const addedIngredients = selectedIngredients.filter(
            (selectedIngredient) =>
                !cartIngredients.some(
                    (cartIngredient) =>
                        cartIngredient.id === selectedIngredient.id
                )
        )

        const removedIngredients = cartIngredients.filter(
            (cartIngredient) =>
                !selectedIngredients.some(
                    (selectedIngredient) =>
                        selectedIngredient.id === cartIngredient.id
                )
        )

        if (addedIngredients.length === 0 && removedIngredients.length === 0) {
            setAlerts([
                {
                    message: "No changes to the ingredients in your cart.",
                    type: "warning",
                },
            ])
            return
        }

        addIngredientsToCart(selectedIngredients)

        const newAlerts: AlertProps[] = []

        if (addedIngredients.length > 0) {
            const names = addedIngredients
                .map((ingredient) => ingredient.tname)
                .join(", ")

            newAlerts.push({
                message: `${names} added to cart.`,
                type: "success",
            })
        }

        if (removedIngredients.length > 0) {
            const names = removedIngredients
                .map((ingredient) => ingredient.tname)
                .join(", ")

            newAlerts.push({
                message: `${names} removed from cart.`,
                type: "info",
            })
        }

        setAlerts(newAlerts)
    }

    const totalPrice = selectedIngredients.reduce(
        (total, ingredient) => total + ingredient.price, 0
    )

    const ingredientsInCart = cartIngredients.length

    const selectedNoCart = selectedIngredients.filter((ingredient) => !cartIngredients.some((cartIngredient) => cartIngredient.id === ingredient.id)).length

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
                                    className={`btn ${selectedIngredients.some((item) => item.id === ingredient.id) ? "btn-success" : "btn-primary"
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
                    <p className="fs-5">
                        Total: ₹{totalPrice}
                        <span className="ms-3">
                            In cart: {ingredientsInCart}
                        </span>
                        <span className="ms-3">
                            Selected, not in cart: {selectedNoCart}
                        </span>
                    </p>
                    {alerts.map((alert, index) => (
                        <Alert
                            key={`${alert.type}-${index}`}
                            message={alert.message}
                            type={alert.type}
                        />
                    ))}
                    <button
                        type="button"
                        onClick={handleBuild}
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