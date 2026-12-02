import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { CartContextType } from "../types/CartContextType";
import type { CartItem } from "../types/CartItem";
import type { Pizza } from "../types/Pizza";
import type { Ingredient } from "../types/Ingredient";

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem("cartItem");

    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : [];
  });
  const [cartIngredients, setCartIngredients] = useState<Ingredient[]>(() => {
    const savedIngredients = localStorage.getItem("cartIngredients");

    return savedIngredients
      ? (JSON.parse(savedIngredients) as Ingredient[])
      : [];
  });

  useEffect(() => {
    localStorage.setItem("cartItem", JSON.stringify(cartItems));
    localStorage.setItem("cartIngredients", JSON.stringify(cartIngredients));
  }, [cartItems, cartIngredients]);

  const addToCart = (pizza: Pizza) => {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find(
        (item) => item.pizza.id === pizza.id,
      );

      if (existingItem) {
        return currentItems.map((item) =>
          item.pizza.id === pizza.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }

      return [...currentItems, { pizza, quantity: 1 }];
    });
  };

  const updateQuantity = (pizzaId: string, quantity: number) => {
    setCartItems((currentItems) =>
      currentItems.map((item) =>
        item.pizza.id === pizzaId ? { ...item, quantity } : item,
      ),
    );
  };

  const removeFromCart = (pizzaId: string) => {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.pizza.id !== pizzaId),
    );
  };

  const clearCart = () => {
    setCartItems([]);
    setCartIngredients([]);
  };

  const addIngredientsToCart = (ingredients: Ingredient[]) => {
    setCartIngredients(ingredients);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartIngredients,
        addIngredientsToCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
