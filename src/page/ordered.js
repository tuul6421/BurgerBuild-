import React, { useState } from "react";
import "./ordered.css";
import { useNavigate, useLocation } from "react-router-dom";
import { db, ref, push } from "../firebase";

function OrderedPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const orderData = location.state || {};
  const [saving, setSaving] = useState(false);

  const handleDelivery = async () => {
    setSaving(true);
    try {
      const orderRef = ref(db, "orders");
      const newOrder = await push(orderRef, {
        meat: orderData.meat || 0,
        cheese: orderData.cheese || 0,
        salad: orderData.salad || 0,
        tomato: orderData.tomato || 0,
        totalPrice: orderData.totalPrice || "0.00",
        createdAt: new Date().toISOString(),
      });
      navigate("/delivery", {
        state: { ...orderData, orderId: newOrder.key },
      });
    } catch (error) {
      console.error("Order save failed:", error);
      alert("Failed to save order. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const ingredients = [
    { name: "Meat", emoji: "🥩", count: orderData.meat || 0 },
    { name: "Cheese", emoji: "🧀", count: orderData.cheese || 0 },
    { name: "Salad", emoji: "🥬", count: orderData.salad || 0 },
    { name: "Tomato", emoji: "🍅", count: orderData.tomato || 0 },
  ];

  return (
    <div className="ordered-page">
      <div className="ordered-card">
        <div className="ordered-icon">✅</div>
        <h2 className="ordered-title">Thank you for your order!</h2>
        <p className="ordered-subtitle">Your burger is being prepared</p>

        <div className="ordered-ingredients">
          {ingredients.map((item) => (
            <div key={item.name} className="ordered-ingredient-row">
              <span className="ordered-ingredient-label">
                {item.emoji} {item.name}
              </span>
              <span className="ordered-ingredient-count">x{item.count}</span>
            </div>
          ))}
        </div>

        <div className="ordered-total">
          <span>Total</span>
          <span className="ordered-price">
            ${orderData.totalPrice || "0.00"}
          </span>
        </div>

        <div className="ordered-actions">
          <button
            onClick={() => navigate("/")}
            className="ordered-btn ordered-btn-secondary"
          >
            ← Back to Builder
          </button>
          <button
            onClick={handleDelivery}
            className="ordered-btn ordered-btn-primary"
            disabled={saving}
          >
            {saving ? "⏳ Saving..." : "🚚 Proceed to Delivery"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderedPage;
