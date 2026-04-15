import React from 'react';
import PostList from './PostList';

const HomePage = ({ addToCart, products }) => {
  return (
    <div className="container">
      <h1 className="category-title" style={{ marginBottom: '30px' }}>Меню Bahandi</h1>
      
      {/* Передаем массив products, чтобы PostList знал, что отрисовывать,
          и addToCart для работы кнопки корзины.
      */}
      <PostList addToCart={addToCart} products={products} />
    </div>
  );
};

export default HomePage;
