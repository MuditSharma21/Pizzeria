import { useEffect, useState } from "react";
import { getPizzas } from "../services/pizzaServices";
import type { Pizza } from "../types/Pizza";
import PizzaCartControl from "../components/PizzaCartControl";
import type { AlertProps } from "../types/AlertProps";
import Alert from "../components/Alert";

function OrderPizza() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState<AlertProps>({
    message: "",
    type: "success",
  });
  const [alertPizzaId, setAlertPizzaId] = useState<string | null>(null);

  useEffect(() => {
    const loadPizzas = async () => {
      try {
        const data = await getPizzas();
        setPizzas(data);
      } catch (error) {
        setError("Failed to load pizzas");
      } finally {
        setLoading(false);
      }
    };

    loadPizzas();
  }, []);

  if (loading) {
    return <p>Loading pizzas...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Order Pizza</h1>

      <div className="row g-3">
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="col-12 col-md-6">
            <div className="card h-100">
              <div className="card-body">
                <div className="row g-2">
                  <div className="col-7">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <div className="d-flex gap-2 justify-content-center">
                        <h2 className="card-title h6">{pizza.name}</h2>
                        <i
                          className="bi bi-square-fill"
                          style={{
                            color: pizza.type === "veg" ? "green" : "red",
                            fontSize: "12px",
                          }}
                        />
                      </div>
                    </div>

                    <p className="card-text small mb-2">{pizza.description}</p>

                    <p className="card-text small mb-2">
                      <strong>Ingredients:</strong>{" "}
                      {pizza.ingredients.join(", ")}
                    </p>

                    <p className="card-text small mb-2">
                      <strong>Toppings:</strong> {pizza.topping.join(", ")}
                    </p>

                    <p className="fw-bold small mb-0">₹{pizza.price}</p>
                  </div>

                  <div className="col-5 d-flex flex-column align-items-center">
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      className="img-fluid"
                      style={{
                        width: "150px",
                        height: "140px",
                        objectFit: "contain",
                      }}
                    />

                    <div className="text-center">
                      {alert.message && alertPizzaId === pizza.id && (
                        <Alert message={alert.message} type={alert.type} />
                      )}

                      <PizzaCartControl
                        pizza={pizza}
                        onRemove={() => {
                          setAlertPizzaId(pizza.id);
                          setAlert({
                            message: `${pizza.name} removed from cart.`,
                            type: "info",
                          });
                        }}
                        onAdd={() => {
                          setAlertPizzaId(pizza.id);
                          setAlert({
                            message: "Pizza added to cart",
                            type: "success",
                          });
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderPizza;
