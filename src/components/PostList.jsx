import React from 'react';
import PostCard from './PostCard';

// 1. Жақша ішіне 'products' қостық, себебі App.js оны осы атпен жібереді
const PostList = ({ products, addToCart, selectedCategory }) => {
  
  // 2. Деректер әлі жүктелмеген болса, қате шықпауы үшін алдын ала тексеру
  if (!products) {
    return <div>Жүктелуде...</div>;
  }

  // Фильтрация логикасы (products енді анықталған)
  const filtered = selectedCategory 
    ? products.filter(p => p.category === selectedCategory) 
    : products;

  return (
    <div className="product-grid">
      {filtered.length > 0 ? (
        filtered.map(p => (
          <PostCard 
            key={p.id} 
            product={p} 
            addToCart={addToCart} 
          />
        ))
      ) : (
        <p>Бұл категорияда тауарлар табылмады.</p>
      )}
    </div>
  );
};

export default PostList;