import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DetailPage = ({ addToCart, products, addReview, user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(5);

  // ID бойынша тауарды іздеу
  const product = products?.find(item => item.id === parseInt(id));

  if (!product) {
    return (
      <div className="detail-container" style={{ textAlign: 'center', paddingTop: '50px' }}>
        <h2 style={{ color: '#333' }}>Тауар табылмады...</h2>
        <button className="menu-btn" onClick={() => navigate('/')} style={{ marginTop: '20px' }}>
          Бас мәзірге қайту
        </button>
      </div>
    );
  }

  // Пікір қалдыру функциясы
  const handleSendReview = () => {
    if (comment.trim() === "") {
      alert("Пікір жазыңыз!");
      return;
    }

    const newReview = {
      // Егер пайдаланушы кірген болса, оның есімін, әйтпесе "Қонақ" деп көрсетеміз
      user: user ? (user.nickname || user.name) : "Қонақ",
      rating: rating,
      text: comment,
      date: new Date().toLocaleDateString()
    };

    addReview(product.id, newReview);
    setComment("");
    alert("Пікіріңіз үшін рақмет!");
  };

  return (
    <div className="detail-container" style={{ backgroundColor: '#ffffff', minHeight: '100vh', padding: '20px' }}>
      <div className="container">
        {/* Артқа қайту батырмасы */}
        <button 
          onClick={() => navigate(-1)} 
          style={{ 
            marginBottom: '30px', 
            background: 'none', 
            border: 'none', 
            color: '#00b140', 
            fontWeight: 'bold', 
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          ← Артқа қайту
        </button>

        {/* Тауардың негізгі картасы */}
        <div className="product-main-card" style={{ 
          display: 'flex', 
          flexWrap: 'wrap', 
          gap: '40px', 
          backgroundColor: '#f9f9f9', 
          padding: '30px', 
          borderRadius: '25px',
          border: '1px solid #eee'
        }}>
          {/* Тауар суреті */}
          <div className="product-image-section" style={{ flex: '1', minWidth: '300px' }}>
            <img 
              src={product.img} 
              alt={product.name} 
              style={{ width: '100%', borderRadius: '20px', boxShadow: '0 5px 15px rgba(0,0,0,0.1)' }} 
            />
          </div>
          
          {/* Тауар ақпараты */}
          <div className="product-info-section" style={{ flex: '1.2', minWidth: '300px' }}>
            <p style={{ color: '#888', fontSize: '14px' }}>ID: {product.id}</p>
            <h1 style={{ color: '#333', fontSize: '32px', marginBottom: '15px' }}>{product.name}</h1>
            
            <div style={{ marginBottom: '25px' }}>
              <strong style={{ color: '#333' }}>Құрамы (Состав):</strong>
              <p style={{ color: '#666', marginTop: '10px', lineHeight: '1.6' }}>{product.ingredients}</p>
            </div>
            
            <div className="price-row" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '40px' }}>
              <span style={{ fontSize: '28px', fontWeight: 'bold', color: '#00b140' }}>
                {product.price} KZT
              </span>
              <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                СЕБЕТКЕ САЛУ
              </button>
            </div>
          </div>
        </div>

        {/* Пікірлер бөлімі */}
        <div className="reviews-section" style={{ marginTop: '60px' }}>
          <h3 style={{ marginBottom: '25px', color: '#333', fontSize: '24px' }}>
            Пікірлер ({product.reviews?.length || 0})
          </h3>
          
          {/* Пікір жазу формасы */}
          <div className="review-form" style={{ 
            backgroundColor: '#f4f4f4', 
            padding: '25px', 
            borderRadius: '20px', 
            marginBottom: '40px' 
          }}>
            <textarea 
              placeholder="Тауар туралы ойыңызды жазыңыз..." 
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              style={{ 
                width: '100%', 
                height: '100px', 
                padding: '15px', 
                borderRadius: '12px', 
                border: '1px solid #ddd',
                marginBottom: '15px',
                fontSize: '15px'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
              <div style={{ color: '#333', fontWeight: '500' }}>
                Бағалау: 
                <select 
                  value={rating} 
                  onChange={(e) => setRating(parseInt(e.target.value))}
                  style={{ 
                    marginLeft: '10px', 
                    padding: '8px', 
                    borderRadius: '8px', 
                    border: '1px solid #ddd',
                    backgroundColor: 'white'
                  }}
                >
                  <option value="5">★★★★★ (5)</option>
                  <option value="4">★★★★☆ (4)</option>
                  <option value="3">★★★☆☆ (3)</option>
                  <option value="2">★★☆☆☆ (2)</option>
                  <option value="1">★☆☆☆☆ (1)</option>
                </select>
              </div>
              <button className="add-to-cart-btn" onClick={handleSendReview} style={{ padding: '12px 25px' }}>
                Пікір қалдыру
              </button>
            </div>
          </div>

          {/* Пікірлер тізімі */}
          <div className="reviews-list">
            {product.reviews && product.reviews.length > 0 ? (
              product.reviews.map((rev, index) => (
                <div key={index} className="review-item" style={{ 
                  backgroundColor: 'white', 
                  padding: '20px', 
                  borderRadius: '15px', 
                  marginBottom: '15px',
                  border: '1px solid #eee',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.02)'
                }}>
                  <div className="review-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                    <strong style={{ color: '#00b140' }}>{rev.user}</strong>
                    <span style={{ color: '#ffcc00' }}>{'★'.repeat(rev.rating)}{'☆'.repeat(5 - rev.rating)}</span>
                  </div>
                  <p style={{ color: '#555', lineHeight: '1.5' }}>{rev.text}</p>
                </div>
              ))
            ) : (
              <p style={{ color: '#888', fontStyle: 'italic' }}>Әзірге пікірлер жоқ. Бірінші болып қалдырыңыз!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailPage;