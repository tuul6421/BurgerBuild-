import React, { useState, useEffect } from "react";
import "./delivery.css";
import { useLocation, useNavigate } from "react-router-dom";
import { db, ref, get, child } from "../firebase";

function DeliveryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [orderData, setOrderData] = useState(location.state || {});
  const [deliveryTime, setDeliveryTime] = useState(30 * 60); // 30 minutes delivery time
  const [isDelivered, setIsDelivered] = useState(false);

  useEffect(() => {
    const orderId = location.state?.orderId;
    if (orderId) {
      get(child(ref(db), `orders/${orderId}`))
        .then((snapshot) => {
          if (snapshot.exists()) {
            setOrderData((prev) => ({ ...prev, ...snapshot.val() }));
          }
        })
        .catch((error) => console.error("Failed to fetch order:", error));
    }
  }, [location.state?.orderId]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDeliveryTime((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsDelivered(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const ingredients = [
    { name: "Meat", emoji: "🥩", count: orderData.meat || 0 },
    { name: "Cheese", emoji: "🧀", count: orderData.cheese || 0 },
    { name: "Salad", emoji: "🥬", count: orderData.salad || 0 },
    { name: "Tomato", emoji: "🍅", count: orderData.tomato || 0 },
  ];

  const progressPercent = ((30 * 60 - deliveryTime) / (30 * 60)) * 100;

  return (
    <div className="delivery-page">
      <div className="delivery-card">
        <div className="delivery-header-icon">{isDelivered ? "🎉" : "🚚"}</div>
        <h2 className="delivery-title">
          {isDelivered ? "Delivered!" : "On the way..."}
        </h2>
        <p className="delivery-subtitle">
          {isDelivered
            ? "Enjoy your burger!"
            : "Your delicious burger is being delivered"}
        </p>

        <div className="delivery-progress-container">
          <div className="delivery-progress-bar">
            <div
              className="delivery-progress-fill"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <p className="delivery-timer">
            {isDelivered
              ? "✅ Arrived!"
              : `⏱ Estimated: ${Math.floor(deliveryTime / 60)}m ${deliveryTime % 60}s remaining`}
          </p>
        </div>

        <div className="delivery-order-summary">
          <h3 className="delivery-summary-title">Order Summary</h3>
          {ingredients.map((item) => (
            <div key={item.name} className="delivery-ingredient-row">
              <span className="delivery-ingredient-label">
                {item.emoji} {item.name}
              </span>
              <span className="delivery-ingredient-count">x{item.count}</span>
            </div>
          ))}
          <div className="delivery-total">
            <span>Total</span>
            <span className="delivery-price">
              ${orderData.totalPrice || "0.00"}
            </span>
          </div>
        </div>

        <button onClick={() => navigate("/")} className="delivery-btn">
          ← Build Another Burger
        </button>
      </div>
    </div>
  );
}

export default DeliveryPage;
