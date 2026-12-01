import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="container py-4">
      <h1>Welcome to Pizzeria</h1>
      <p>Choose a pizza or build your own</p>
      <Link to={"/order-pizza"}>Order Pizza</Link>
      {" | "}
      <Link to={"/build-your-pizza"}>Build Your Pizza</Link>
    </div>
  )
}

export default Home