import React from "react";
import "./control.css";
import { useNavigate } from "react-router-dom";

function BuildControl(props) {
  const navigate = useNavigate();
  const handleOrder = () => {
    navigate("/ordered", {
      state: {
        meat: props.meat,
        cheese: props.cheese,
        salad: props.salad,
        tomato: props.tomato,
        totalPrice: props.totalPrice(),
      },
    });
  };

  const ingredients = [
    {
      name: "Meat",
      emoji: "🥩",
      count: props.meat,
      add: props.addmeat,
      remove: props.removemeat,
    },
    {
      name: "Cheese",
      emoji: "🧀",
      count: props.cheese,
      add: props.addcheese,
      remove: props.removecheese,
    },
    {
      name: "Salad",
      emoji: "🥬",
      count: props.salad,
      add: props.addsalad,
      remove: props.removesalad,
    },
    {
      name: "Tomato",
      emoji: "🍅",
      count: props.tomato,
      add: props.addtomato,
      remove: props.removetomato,
    },
  ];

  const total = props.meat + props.cheese + props.salad + props.tomato;

  return (
    <div className="controls">
      <h2>🍔 Build Your Burger</h2>

      <table className="control-table">
        <thead>
          <tr>
            <th>Ingredient</th>
            <th>Qty</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {ingredients.map((item) => (
            <tr key={item.name}>
              <td className="ingredient-name">
                <span className="ingredient-emoji">{item.emoji}</span>
                {item.name}
              </td>
              <td className="ingredient-count">{item.count}</td>
              <td className="ingredient-actions">
                <button
                  onClick={item.remove}
                  className="btn-remove"
                  disabled={item.count === 0}
                >
                  −
                </button>
                <button onClick={item.add} className="btn-add">
                  +
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="order-section">
        <p className="total-text">
          Total ingredients: <strong>{total}</strong>
        </p>
        <button
          className="order-button"
          disabled={total === 0}
          onClick={handleOrder}
        >
          🛒 Order Now
          <span className="total-price"> (${props.totalPrice()}) </span>
        </button>
      </div>
    </div>
  );
}
export default BuildControl;
