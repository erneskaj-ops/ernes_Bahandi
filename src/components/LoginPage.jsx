import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios'; // Қосылды

const LoginPage = ({ onAuth }) => { // App.js-тегі жаңа функцияны қолданамыз
    const [formData, setFormData] = useState({ nickname: '', password: '' });
    const navigate = useNavigate();

    const handleLogin = async (e) => { // Асинхронды болды
        e.preventDefault();
        
        try {
            // 1. Серверден пайдаланушыны никнейм және пароль арқылы іздейміз
            const response = await axios.get(`https://c94d09931516c176.mokky.dev/users?username=${formData.nickname}&password=${formData.password}`);

            // 2. Егер массив бос болмаса, пайдаланушы табылды деген сөз
            if (response.data.length > 0) {
                const foundUser = response.data[0];
                
                onAuth(foundUser); // App.js күйін және localStorage-ті жаңартамыз
                alert(`Қош келдіңіз, ${foundUser.username}!`);
                navigate('/'); // Басты бетке өту
            } else {
                alert('Қате: Никнейм немесе құпия сөз дұрыс емес.');
            }
        } catch (error) {
            console.error("Кіру кезінде қате шықты:", error);
            alert('Сервермен байланыс үзілді немесе базада қате.');
        }
    };

    return (
        <div className="container" style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '80vh' 
        }}>
            <div style={{ 
                backgroundColor: '#1a1a1a', 
                padding: '40px', 
                borderRadius: '15px', 
                width: '100%', 
                maxWidth: '380px',
                border: '1px solid #333',
                boxShadow: '0 10px 25px rgba(0,0,0,0.5)'
            }}>
                <h2 style={{ 
                    color: '#00b140', 
                    textAlign: 'center', 
                    marginBottom: '30px',
                    fontSize: '24px' 
                }}>
                    Аккаунтқа кіру
                </h2>

                <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ color: '#888', fontSize: '14px', marginLeft: '5px' }}>Никнейм:</label>
                        <input 
                            type="text" 
                            placeholder="username" 
                            required 
                            style={inputStyle}
                            onChange={e => setFormData({...formData, nickname: e.target.value})} 
                        />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ color: '#888', fontSize: '14px', marginLeft: '5px' }}>Құпия сөз:</label>
                        <input 
                            type="password" 
                            placeholder="********" 
                            required 
                            style={inputStyle}
                            onChange={e => setFormData({...formData, password: e.target.value})} 
                        />
                    </div>

                    <button type="submit" className="add-btn" style={{ 
                        width: '100%', 
                        marginTop: '10px',
                        padding: '12px',
                        fontSize: '16px',
                        backgroundColor: '#00b140',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontWeight: 'bold',
                        transition: '0.3s'
                    }}>
                        Кіру
                    </button>
                </form>

                <p style={{ marginTop: '25px', textAlign: 'center', fontSize: '14px', color: '#888' }}>
                    Бірінші рет пе? <Link to="/register" style={{ color: '#00b140', fontWeight: 'bold', textDecoration: 'none' }}>Тіркелу</Link>
                </p>
            </div>
        </div>
    );
};

const inputStyle = {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #333',
    backgroundColor: '#252525',
    color: 'white',
    outline: 'none',
    fontSize: '14px',
    transition: 'border-color 0.3s'
};

export default LoginPage;