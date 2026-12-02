import { useEffect, useState } from "react";
import type { Ingredient } from "../types/Ingredient";
import { getIngredients } from "../services/ingredientServices";
import { useCart } from "../context/CartContext";
import type { AlertProps } from "../types/AlertProps";
import Alert from "../components/Alert";

function BuildYourPizza() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>(
    () => {
      const savedIngredients = localStorage.getItem("selectedIngredients");

      return savedIngredients
        ? (JSON.parse(savedIngredients) as Ingredient[])
        : [];
    },
  );
  const { addIngredientsToCart, cartIngredients } = useCart();
  const [alerts, setAlerts] = useState<AlertProps[]>([]);

  const toggleIngredient = (ingredient: Ingredient) => {
    setSelectedIngredients((current) => {
      const alreadySelected = current.some((item) => item.id === ingredient.id);

      if (alreadySelected) {
        return current.filter((item) => item.id !== ingredient.id);
      }

      return [...current, ingredient];
    });
  };

  const handleBuild = () => {
    const addedIngredients = selectedIngredients.filter(
      (selectedIngredient) =>
        !cartIngredients.some(
          (cartIngredient) => cartIngredient.id === selectedIngredient.id,
        ),
    );

    const removedIngredients = cartIngredients.filter(
      (cartIngredient) =>
        !selectedIngredients.some(
          (selectedIngredient) => selectedIngredient.id === cartIngredient.id,
        ),
    );

    if (addedIngredients.length === 0 && removedIngredients.length === 0) {
      setAlerts([
        {
          message: "No changes to the ingredients in your cart.",
          type: "warning",
        },
      ]);
      return;
    }

    addIngredientsToCart(selectedIngredients);

    const newAlerts: AlertProps[] = [];

    if (addedIngredients.length > 0) {
      const names = addedIngredients
        .map((ingredient) => ingredient.tname)
        .join(", ");

      newAlerts.push({
        message: `${names} added to cart.`,
        type: "success",
      });
    }

    if (removedIngredients.length > 0) {
      const names = removedIngredients
        .map((ingredient) => ingredient.tname)
        .join(", ");

      newAlerts.push({
        message: `${names} removed from cart.`,
        type: "info",
      });
    }

    setAlerts(newAlerts);
  };

  const totalPrice = selectedIngredients.reduce(
    (total, ingredient) => total + ingredient.price,
    0,
  );

  const ingredientsInCart = cartIngredients.length;

  const selectedNoCart = selectedIngredients.filter(
    (ingredient) =>
      !cartIngredients.some(
        (cartIngredient) => cartIngredient.id === ingredient.id,
      ),
  ).length;

  useEffect(() => {
    const loadIngredients = async () => {
      try {
        const data = await getIngredients();
        setIngredients(data);
      } catch (error) {
        setError("Failed to load ingredients.");
      } finally {
        setLoading(false);
      }
    };

    loadIngredients();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "selectedIngredients",
      JSON.stringify(selectedIngredients),
    );
  }, [selectedIngredients]);

  if (loading) {
    return <p className="container py-4">Loading ingredients...</p>;
  }

  if (error) {
    return <p className="container py-4 text-danger">{error}</p>;
  }

  return (
    <div className="container py-4 text-center">
      <h1>Build Your Pizza</h1>
      <p>
        Pizzeria now gives you options to build your own pizza. Customize your
        pizza by choosing ingredients from the list given below:
      </p>

      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          {ingredients.map((ingredient) => {
            const isSelected = selectedIngredients.some(
              (item) => item.id === ingredient.id,
            );

            return (
              <div key={ingredient.id} className="card mb-2">
                <div
                  className="card-body d-flex align-items-center gap-3"
                  style={{ padding: "8px 12px" }}
                >
                  <img
                    src={ingredient.image}
                    alt={ingredient.tname}
                    style={{
                      width: "55px",
                      height: "45px",
                      objectFit: "contain",
                    }}
                  />

                  <span className="flex-grow-1">{ingredient.tname}</span>

                  <span className="text-nowrap">₹{ingredient.price}</span>

                  <button
                    type="button"
                    onClick={() => toggleIngredient(ingredient)}
                    className={`btn btn-sm ${
                      isSelected ? "btn-dark" : "btn-outline-warning"
                    }`}
                  >
                    {isSelected ? "Remove" : "Add"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="row justify-content-center mt-3">
        <div className="col-12 col-lg-8">
          <div className="card">
            <div className="card-body py-2 px-3">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <span>
                  Total: <strong>₹{totalPrice}</strong>
                </span>

                <span>
                  In cart: <strong>{ingredientsInCart}</strong>
                </span>

                <span>
                  Selected, not in cart: <strong>{selectedNoCart}</strong>
                </span>
              </div>

              {alerts.map((alert, index) => (
                <Alert
                  key={`${alert.type}-${index}`}
                  message={alert.message}
                  type={alert.type}
                  offset={index * 60}
                />
              ))}

              <button
                type="button"
                onClick={handleBuild}
                className="btn btn-warning btn-sm mt-2"
              >
                Build Your Pizza
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}



export default BuildYourPizza