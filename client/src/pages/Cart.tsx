import { useState } from "react";
import PizzaCartControl from "../components/PizzaCartControl";
import { useCart } from "../context/CartContext";

function Cart() {
    const { cartItems, clearCart, cartIngredients } = useCart()
    const [showIngredients, setShowIngredients] = useState(false)
    const [confirmation, setConfirmation] = useState("")
    const [orderPlaced, setOrderPlaced] = useState(false)

    const pizzaTotal = cartItems.reduce(
        (sum, item) => sum + item.pizza.price * item.quantity, 0
    )

    const ingredientsTotal = cartIngredients.reduce(
        (sum, ingredients) => sum + ingredients.price, 0
    )

    const total = pizzaTotal + ingredientsTotal

    const handlePay = () => {
        if (cartItems.length === 0 && cartIngredients.length === 0) {
            setConfirmation("Your cart is empty.")
        }

        setConfirmation(`Order confirmed! Total: ₹${total.toFixed(2)}`)

        clearCart()
        localStorage.removeItem("selectedIngredients")
        setOrderPlaced(true)
    }

    const handleClearCart = () => {
        clearCart()
        localStorage.removeItem("selectedIngredients")
    }
    
    return (
        <div className="container py-4">
            <h1 className="mb-4">My Cart</h1>

            {confirmation && (
                <div className="alert alert-success">
                    {confirmation}
                </div>
            )}

            {!orderPlaced && (
                cartItems.length === 0 && cartIngredients.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <div className="row g-4">
                        <div className="col-12 col-lg-8">
                            <ul className="list-group">
                                {cartItems.map((item) => (
                                    <li
                                        key={item.pizza.id}
                                        className="list-group-item"
                                    >
                                        <div className="d-flex justify-content-between align-items-center gap-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <img 
                                                    src={item.pizza.image}
                                                    alt={item.pizza.name}
                                                    className="rounded"
                                                    style={{
                                                        width: "64px",
                                                        height: "64px",
                                                        objectFit: "cover"
                                                    }}
                                                />

                                                <div>
                                                <strong>{item.pizza.name}</strong>
                                                <p className="mb-0">
                                                    ₹{item.pizza.price} each
                                                </p>
                                            </div>
                                            </div>

                                            <PizzaCartControl pizza={item.pizza}/>

                                            <strong>
                                                ₹{item.pizza.price * item.quantity}
                                            </strong>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <p className="text-end fw-bold mt-3">
                                Subtotal: ₹{total}
                            </p>
                        </div>

                        <div className="col-12 col-lg-4">
                            <div className="card">
                                <div className="card-header">
                                    The total amount
                                </div>

                                <div className="card-body">
                                    <div className="d-flex justify-content-between">
                                        <span>Pizza</span>
                                        <span>₹{pizzaTotal.toFixed(2)}</span>
                                    </div>

                                    <div className="d-flex justify-content-between align-items-center">
                                        <span>Ingredients</span>

                                        <div className="d-flex align-items-center gap-2">
                                            <span>₹{ingredientsTotal.toFixed(2)}</span>

                                            <button
                                                type="button"
                                                onClick={() => setShowIngredients((current) => !current)}
                                                className="btn btn-sm btn-outline-secondary"
                                            >
                                                <i
                                                    className={`bi ${showIngredients ? "bi-chevron-up" : "bi-chevron-down"}`}
                                                ></i>
                                            </button>
                                        </div>
                                    </div>

                                    {showIngredients && (
                                        <div className="mt-2">
                                            {cartIngredients.length === 0 ? (
                                                <p className="text-muted mb-0">No ingredients added.</p>
                                            ) : (
                                                <ul className="list-group">
                                                    {cartIngredients.map((ingredient) => (
                                                        <li
                                                            key={ingredient.id}
                                                            className="list-group-item d-flex justify-content-between"
                                                        >
                                                            <span>{ingredient.tname}</span>
                                                            <span>{ingredient.price.toFixed(2)}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    )}

                                    <hr />

                                    <div className="d-flex justify-content-between fw-bold">
                                        <span>Total</span>
                                        <span>₹{total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex gap-2 mt-3">
                                <button
                                    type="button"
                                    className="btn btn-warning flex-grow-1"
                                    onClick={handlePay}
                                >
                                    Pay
                                </button>

                                <button
                                    type="button"
                                    onClick={handleClearCart}
                                    className="btn btn-dark flex-grow-1"
                                >
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div>
                </>
            ))}
        </div>
    )
}

export default Cart