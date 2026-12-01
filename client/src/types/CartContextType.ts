import type { CartItem } from "./CartItem";
import type { Ingredient } from "./Ingredient";
import type { Pizza } from "./Pizza";

export type CartContextType = {
    cartItems: CartItem[];
    addToCart: (pizza: Pizza) => void;
    updateQuantity: (pizzaId: string, quantity: number) => void;
    removeFromCart: (pizzaId: string) => void;
    clearCart: () => void;
    cartIngredients: Ingredient[];
    addIngredientsToCart: (ingredients: Ingredient[]) => void;
}