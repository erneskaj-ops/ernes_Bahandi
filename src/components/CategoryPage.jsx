import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // useParams-ті useLocation-ге ауыстырдық
import PostList from './PostList';

const CategoryPage = ({ products, addToCart }) => {
  const navigate = useNavigate();
  const { search } = useLocation(); // URL-дегі "?type=burgers" бөлігін ұстап алады

  // Сұрақ белгісінен кейінгі мәнді оқу үшін URLSearchParams қолданамыз
  const queryParams = new URLSearchParams(search);
  const type = queryParams.get('type'); // "burgers", "drinks" немесе "combo" мәнін береді

  // Тақырыптар тізімі
  const titles = {
    burgers: 'Бургеры',
    drinks: 'Напитки',
    combo: 'Комбо наборы'
  };

  return (
    <div className="container">
      {/* Артқа қайту батырмасы */}
      <button 
        className="menu-btn" 
        style={{ 
          color: 'black', 
          marginBottom: '20px', 
          cursor: 'pointer',
          padding: '8px 16px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          backgroundColor: 'white'
        }} 
        onClick={() => navigate('/')}
      >
        ← На главную
      </button>

      {/* URL-дегі type бойынша тақырыпты шығару */}
      <h1 className="category-title">{titles[type] || 'Категория'}</h1>

      {/* PostList-ке деректерді және таңдалған категорияны жібереміз */}
      <PostList 
        products={products} 
        addToCart={addToCart} 
        selectedCategory={type} 
      />
    </div>
  );
};

export default CategoryPage;