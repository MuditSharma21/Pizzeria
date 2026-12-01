import { useEffect, useState } from "react";
import { getPizzas } from "../services/pizzaServices";
import type { Pizza } from "../types/Pizza";
import PizzaCartControl from "../components/PizzaCartControl";

function OrderPizza() {
  const [pizzas, setPizzas] = useState<Pizza[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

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
      <h1 className="mb-4">Order Pizza</h1>

      <div className="row g-4">
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100">
              <img
                src={pizza.image}
                alt={pizza.name}
                className="card-img-top"
              />
              <div className="card-body">
                <h2 className="card-title h5">{pizza.name}</h2>
                <p className="card-text">{pizza.description}</p>
                <p className="fw-bold mb-0">₹{pizza.price}</p>
                <PizzaCartControl pizza={pizza}/>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderPizza