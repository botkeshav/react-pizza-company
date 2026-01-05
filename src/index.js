import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
const pizzaData = [
  {
    name: "focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: true,
  },
  {
    name: "salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: false,
  },
  {
    name: "spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
];

function Menu() {
  // const pizzas = [];
  const pizzas = pizzaData;
  const numPizza = pizzas.length;

  return (
    <main className="menu">
      <h2>Our Menu</h2>

      {numPizza > 0 ? ( // for some truthy and falsey value
        <>
          <p>
            Authentic italian cuisine, 6 creative dishes to choose from. All
            from our stone ove, all organic, all delicious.
          </p>
          <ul className="pizzas">
            {pizzaData.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
          </ul>
        </>
      ) : (
        <p>ALL Pizzas are sold out</p>
      )}
      {/* <Pizza
        name="spinaci"
        ingredients="Tomato, spinach"
        price={12}
        photoName="pizzas/spinaci.jpg"
      /> */}
    </main>
  );
}
function App() {
  return (
    <div className="container">
      {/* <h1>Hello React</h1> */}
      <Header />
      <Menu />
      <Footer />
    </div>
  );
}
function Header() {
  const style = { color: "red", fontSize: "48px" };
  // return <h1 style={style}>Fast React Pizza Company</h1>;
  return (
    <header className="header">
      <h1 style={style}>Fast React Pizza Co.</h1>
    </header>
  );
}

function Pizza({ pizzaObj }) {
  // if (pizzaObj.soldOut) return null;

  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
      <img src={pizzaObj.photoName} alt="shoot" />
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? "SOLD OUT" : pizzaObj.price}</span>
      </div>
    </li>
  );
}

function Footer() {
  const hour = new Date().getHours();

  // if (hour >= 22 && hour <= 12) alert("We are close");
  // else alert("We are open");

  const isOpen = hour >= 0 && hour <= 12;

  // return React.createElement("footer", null, "We're currently open !");
  // return <p>We're currently open !</p>;
  return (
    <footer className="footer">
      {isOpen && <button className="btn">Order</button>}
    </footer>
  );
}

//React V18
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

//before react 18
// React.render(<App />);
