import React from "react";

const Card = ({ title, description, category, rating, price, images }) => {
  return (
    <div className="card">
      <div className="card-img">
        <img src={Array.isArray(images) ? images[0] : images} alt={title} />
      </div>
      <div className="card-content">
        <h2 className="title">{title}</h2>
        <p className="category">{category}</p>
        <p className="desc">{description.slice(0, 80)}...</p>
        <div className="card-footer">
          <span className="price">${price}</span>
          <span className="rating">⭐ {rating}</span>
        </div>
        <button className="btn">Buy Now</button>
      </div>
    </div>
  );
};

export default Card;
