import React, { useState } from "react";
import "./App.css";
import Burger from "./component/burgerbuild/burger";
import BuildControl from "./component/burgercontrol/control";
import OrderedPage from "./page/ordered";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Delivery from "./page/delivery";
import Order from "./component/order/order";

function BurgerBuilderPage() {
  const [meat, setMeat] = useState(0);
  const [cheese, setCheese] = useState(0);
  const [salad, setSalad] = useState(0);
  const [tomato, setTomato] = useState(0);

  const ingredientsPrice = {
    meat: 1.5,
    cheese: 0.5,
    salad: 0.5,
    tomato: 0.4,
  };
  const baseBurgerPrice = 2.0;
  const calculatePrice = () => {
    const totalPrice =
      baseBurgerPrice +
      meat * ingredientsPrice.meat +
      cheese * ingredientsPrice.cheese +
      salad * ingredientsPrice.salad +
      tomato * ingredientsPrice.tomato;
    return totalPrice.toFixed(2);
  };

  const addmeat = () => setMeat(meat + 1);
  const addcheese = () => setCheese(cheese + 1);
  const addsalad = () => setSalad(salad + 1);
  const addtomato = () => setTomato(tomato + 1);

  const removemeat = () => {
    if (meat > 0) setMeat(meat - 1);
  };
  const removecheese = () => {
    if (cheese > 0) setCheese(cheese - 1);
  };
  const removesalad = () => {
    if (salad > 0) setSalad(salad - 1);
  };
  const removetomato = () => {
    if (tomato > 0) setTomato(tomato - 1);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Burger Build</h1>
        <p>Build your own burger!</p>
      </header>
      <main>
        <section className="burger-builder">
          <Burger meat={meat} cheese={cheese} salad={salad} tomato={tomato} />
          <BuildControl
            meat={meat}
            cheese={cheese}
            salad={salad}
            tomato={tomato}
            addmeat={addmeat}
            addcheese={addcheese}
            addsalad={addsalad}
            addtomato={addtomato}
            removemeat={removemeat}
            removecheese={removecheese}
            removesalad={removesalad}
            removetomato={removetomato}
            totalPrice={calculatePrice}
            ingredientsPrice={ingredientsPrice}
          />
        </section>
        <section className="price-display">
          <h2>Total Price: ${calculatePrice()}</h2>
          <p>Base Price: ${baseBurgerPrice.toFixed(2)}</p>
        </section>
      </main>
      <footer className="App-footer">
        <p>&copy; 2026 Burger Build. All rights reserved.</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BurgerBuilderPage />} />
        <Route path="/order" element={<Order />} />
        <Route path="/ordered" element={<OrderedPage />} />
        <Route path="/delivery" element={<Delivery />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
