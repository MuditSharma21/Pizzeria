import { useCart } from "../context/CartContext"
import type { Pizza } from "../types/Pizza"

function PizzaCartControl({ pizza }: { pizza : Pizza }) {
    const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart()

    const cartItem = cartItems.find(
        (item) => item.pizza.id === pizza.id
    )

    if (!cartItem) {
        return (
            <button
                type="button"
                className="btn btn-primary mt-3"
                onClick={() => addToCart(pizza)}
            >
                Add to Cart
            </button> 
        )
    }
    
  return (
     <div className="d-flex align-items-center gap-2 mt-3">
            <button
                type="button"
                aria-label={`Decrease quantity of ${pizza.name}`}
                disabled={cartItem.quantity <= 1}
                onClick={() =>
                    updateQuantity(pizza.id, cartItem.quantity - 1)
                }
                className="btn btn-outline-primary"
            >
                −
            </button>

            <span>{cartItem.quantity}</span>

            <button
                type="button"
                aria-label={`Increase quantity of ${pizza.name}`}
                onClick={() =>
                    updateQuantity(pizza.id, cartItem.quantity + 1)
                }
                className="btn btn-outline-primary"
            >
                +
            </button>

            <button
                type="button"
                className="btn btn-outline-danger"
                aria-label={`Remove ${pizza.name} from cart`}
                title="Remove from cart"
                onClick={() => removeFromCart(pizza.id)}
            >
                <i className="bi bi-trash3" aria-hidden="true"></i>
            </button>
        </div>
  )
}

export default PizzaCartControl