import React from "react";
import "./order.css";

function Order(props) {
  const ingredients = [
    { name: "Meat", emoji: "🥩", count: props.meat || 0 },
    { name: "Cheese", emoji: "🧀", count: props.cheese || 0 },
    { name: "Salad", emoji: "🥬", count: props.salad || 0 },
    { name: "Tomato", emoji: "🍅", count: props.tomato || 0 },
  ];

  return (
    <div className="order">
      <div className="order-card">
        <div className="order-icon">📋</div>
        <h2 className="order-title">Your Order</h2>
        <p className="order-subtitle">Review your burger details</p>

        <div className="order-ingredients">
          {ingredients.map((item) => (
            <div key={item.name} className="order-ingredient-row">
              <span className="order-ingredient-label">
                {item.emoji} {item.name}
              </span>
              <span className="order-ingredient-count">x{item.count}</span>
            </div>
          ))}
        </div>

        <div className="order-total">
          <span>Total</span>
          <span className="order-total-price">
            ${props.totalPrice ? props.totalPrice() : "0.00"}
          </span>
        </div>

        <button onClick={props.onOrder} className="order-place-btn">
          🛒 Place Order
        </button>
      </div>
    </div>
  );
}
export default Order;
