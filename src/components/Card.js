import React from "react";
import './Card.css'

function Card({ image, name, price }) {
  return (
    <div className="card">
      <img src={image} alt={name} />

      <h2>{name}</h2>
      <p>₹{price}</p>

      <button>Add to Cart</button>
    </div>
  );
}

export default Card;