function Home() {
  return (
    <div className="container py-4" style={{ maxWidth: "1000px" }}>
      <section className="mb-4">
        <h1 className="text-center mb-3">Our story</h1>

        <p className="small text-muted">
          We believe in good food, fresh ingredients, and the joy that comes
          from sharing a meal. At Pizzeria, we bring people together with
          delicious pizzas made fresh every day. From our classic recipes to our
          unique creations, every pizza is prepared with care.
        </p>

        <p className="small text-muted">
          Our journey began with a simple idea: make great pizza using quality
          ingredients and serve it with a smile. We continue to bring that
          passion to every pizza we make.
        </p>

        <p className="small text-muted mb-0">
          Whether you're enjoying a family meal or catching up with friends,
          we're happy to be part of your table.
        </p>
      </section>

      <section className="row align-items-center g-4 mb-4">
        <div className="col-12 col-md-5">
          <img
            src="/images/home-ingredients.jpg"
            alt="Fresh pizza ingredients"
            className="img-fluid rounded"
            style={{ width: "100%", height: "220px", objectFit: "cover" }}
          />
        </div>

        <div className="col-12 col-md-7">
          <h2 className="h4 mb-3">Ingredients</h2>
          <p className="small text-muted mb-0">
            We're serious about goodness. We use quality ingredients to make
            every pizza delicious, from our fresh vegetables and flavorful
            toppings to our carefully prepared dough and sauce.
          </p>
        </div>
      </section>

      <section className="row align-items-center g-4 mb-4">
        <div className="col-12 col-md-5 order-2 order-md-1">
          <h2 className="h4 mb-3">Our Chefs</h2>
          <p className="small text-muted mb-0">
            Our chefs bring passion and care to every pizza. With attention to
            detail and a love for great food, they prepare each order to make
            your meal special.
          </p>
        </div>

        <div className="col-12 col-md-7 order-1 order-md-2">
          <img
            src="/images/home-chef.jpg"
            alt="Chef preparing food"
            className="img-fluid rounded"
            style={{ width: "100%", height: "220px", objectFit: "cover" }}
          />
        </div>
      </section>

      <section className="row align-items-center g-4 mb-4">
        <div className="col-12 col-md-5">
          <img
            src="/images/home-timer.jpg"
            alt="Delivery time"
            className="img-fluid rounded"
            style={{ width: "100%", height: "180px", objectFit: "cover" }}
          />
        </div>

        <div className="col-12 col-md-7">
          <h2 className="h4 mb-3">45 min delivery</h2>
          <p className="small text-muted mb-0">
            Freshly prepared pizza, delivered to your door. Place your order and
            enjoy your favorites at home.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
