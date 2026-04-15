import React from 'react';
import { Link } from 'react-router-dom';

// Добавляем onLogout в пропсы, который мы передали из App.js
const Header = ({ cartCount, user, onLogout }) => {
    return (
        <header>
            <Link to="/" className="logo" style={{color: 'white', textDecoration: 'none'}}>BAHANDI</Link>
            
            <nav className="nav-links">
                <Link to="/category?type=burgers" className="menu-btn">Бургеры</Link>
                <Link to="/category?type=drinks" className="menu-btn">Напитки</Link>
                <Link to="/category?type=combo" className="menu-btn">Комбо</Link>
            </nav>

            <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
                {user ? (
                    // Если пользователь вошел, показываем никнейм и кнопку выхода
                    <div style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
                        <span style={{
                            fontWeight: 'bold', 
                            color: 'white', 
                            backgroundColor: 'rgba(0,0,0,0.1)', 
                            padding: '5px 12px', 
                            borderRadius: '20px'
                        }}>
                            {/* Используем username, так как мы его сохраняли в RegisterPage */}
                            @{user.username || user.nickname}
                        </span>
                        <button 
                            onClick={onLogout} 
                            className="menu-btn" 
                            style={{background: '#ff4d4d', border: 'none', cursor: 'pointer'}}
                        >
                            Шығу
                        </button>
                    </div>
                ) : (
                    // Если не вошел — кнопку Войти
                    <Link to="/login" className="menu-btn">Войти</Link>
                )}
                
                <Link to="/cart" className="menu-btn" style={{background: 'white', color: 'black', display: 'flex', alignItems: 'center', gap: '5px'}}>
                    🛒 <span>({cartCount})</span>
                </Link>
            </div>
        </header>
    );
};

export default Header;