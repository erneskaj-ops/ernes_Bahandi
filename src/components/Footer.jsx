import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer" style={{ 
      backgroundColor: '#1a1a1a', 
      color: '#fff', 
      padding: '40px 0 20px', 
      marginTop: '50px',
      borderTop: '3px solid #00b140' // Фирменный зеленый цвет Bahandi
    }}>
      <div className="container" style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        flexWrap: 'wrap',
        gap: '20px' 
      }}>
        
        {/* Логотип и описание проекта */}
        <div style={{ flex: '1', minWidth: '250px' }}>
          <h2 style={{ color: '#00b140', marginBottom: '15px' }}>BAHANDI</h2>
          <p style={{ color: '#888', fontSize: '14px', lineHeight: '1.6' }}>
            Біздің бургерлер — нағыз дәм мен сапаның үйлесімі. 
            Әрқашан балғын өнімдер мен тез жеткізу.
          </p>
        </div>

        {/* Навигация по категориям */}
        <div style={{ flex: '1', minWidth: '150px' }}>
          <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Мәзір</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>Басты бет</Link>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/category/burgers" style={{ color: '#ccc', textDecoration: 'none' }}>Бургерлер</Link>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/category/drinks" style={{ color: '#ccc', textDecoration: 'none' }}>Сусындар</Link>
            </li>
            <li style={{ marginBottom: '8px' }}>
              <Link to="/category/combo" style={{ color: '#ccc', textDecoration: 'none' }}>Комбо</Link>
            </li>
          </ul>
        </div>

        {/* Контактная информация */}
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>Контактілер</h3>
          <p style={{ color: '#ccc', marginBottom: '8px', fontSize: '14px' }}>📍 Алматы қ., Абай даңғылы, 10</p>
          <p style={{ color: '#ccc', marginBottom: '8px', fontSize: '14px' }}>📞 +7 (777) 777-77-77</p>
          <p style={{ color: '#ccc', fontSize: '14px' }}>📧 info@bahandi.kz</p>
        </div>

      </div>

      <hr style={{ border: '0', borderTop: '1px solid #333', margin: '30px 0 20px' }} />
      
      <div className="container" style={{ textAlign: 'center' }}>
        <p style={{ color: '#666', fontSize: '12px', margin: 0 }}>
          © {new Date().getFullYear()} BAHANDI. Барлық құқықтар қорғалған.
        </p>
        {/* Твоя шутка про активацию Windows в стиле проекта */}
        <p style={{ fontSize: '10px', marginTop: '10px', color: '#333', cursor: 'default' }}>
          Активация Windows: Чтобы активировать Windows, перейдите в раздел "Параметры".
        </p>
      </div>
    </footer>
  );
};

export default Footer;