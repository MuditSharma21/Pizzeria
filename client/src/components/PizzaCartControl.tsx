import { useCart } from "../context/CartContext";
import type { Pizza } from "../types/Pizza";

function PizzaCartControl({
  pizza,
  onRemove,
  onAdd,
}: {
  pizza: Pizza;
  onRemove: () => void;
  onAdd?: () => void;
}) {
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useCart();

  const handleAdd = () => {
    addToCart(pizza);
    onAdd?.();
  };

  const handleRemove = () => {
    removeFromCart(pizza.id);
    onRemove();
  };

  const cartItem = cartItems.find((item) => item.pizza.id === pizza.id);

  return (
    <>
      {!cartItem ? (
        <button
          type="button"
          className="btn btn-warning mt-3"
          onClick={handleAdd}
        >
          Add to Cart
        </button>
      ) : (
        <div className="d-flex align-items-center gap-2 mt-3">
          <button
            type="button"
            disabled={cartItem.quantity <= 1}
            onClick={() => updateQuantity(pizza.id, cartItem.quantity - 1)}
            className="btn btn-outline-warning"
          >
            −
          </button>

          <span>{cartItem.quantity}</span>

          <button
            type="button"
            onClick={() => updateQuantity(pizza.id, cartItem.quantity + 1)}
            className="btn btn-outline-warning"
          >
            +
          </button>

          <button
            type="button"
            className="btn btn-outline-dark"
            onClick={handleRemove}
          >
            <i className="bi bi-trash3"></i>
          </button>
        </div>
      )}
    </>
  );
}

export default PizzaCartControl;
