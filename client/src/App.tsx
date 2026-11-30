import { useEffect, useState } from 'react';
import './App.css'
import { getPizzas } from './services/pizzaServices';
import type { Pizza } from './types/Pizza';

function App() {
  const [pizzas, setPizzas] = useState<Pizza[]>([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadPizzas = async () => {
      try {
        const data = await getPizzas()
        setPizzas(data)
      } catch (error) {
        setError("Failed to load pizzas")
      } finally {
        setLoading(false)
      }
    }

    loadPizzas()
  }, [])

  if (loading) {
    return <p>Loading pizzas...</p>
  }
  
  if (error) {
    return <p>{error}</p>
  }
  
  return(
    <div>
      <h1>Pizzeria</h1>

      {pizzas.map((pizza) => (
        <div key={pizza.id}>
          <h2>{pizza.name}</h2>
          <p>{pizza.price}</p>
        </div>
      ))}
    </div>
  )
}

export default App
