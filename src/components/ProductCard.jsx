import React from "react";
import './ProductCard.css';
function ProductCard({ name, price, description }) {

    const firstLetter = name.charAt(0).toUpperCase();

    return (
        <div className="card">

            <div className="avatar">
                {firstLetter}
            </div>

            <h2>{name}</h2>

            <p className="price">${price}</p>

            <p className="desc">{description}</p>

            <button className="btn">Order Now</button>

        </div>
    );
}

export default ProductCard;