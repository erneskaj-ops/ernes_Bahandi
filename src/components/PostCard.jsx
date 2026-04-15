import React from 'react';
import { useNavigate } from 'react-router-dom';

const PostCard = ({ product, addToCart }) => {
  const navigate = useNavigate();
  return (
    <div className="product-card">
      <img src={product.img } alt={product.name}  onClick={() => navigate(`/product/${product.id}`)} />
      <div className="info">
        <h3>{product.price} ₸</h3>
        <p>{product.name}</p>
        <button className="add-btn" onClick={() => addToCart(product)}>В корзину</button>
      </div>
    </div>
  );
};

export default PostCard;