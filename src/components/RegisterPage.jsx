import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const RegisterPage = ({ onAuth }) => {
  const [formData, setFormData] = useState({
    name: '',
    nickname: '',
    contact: '', 
    password: ''
  });
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Тексеру
    if (!formData.name || !formData.contact || !formData.password || !formData.nickname) {
      alert("Барлық жолдарды толтырыңыз!");
      return;
    }

    try {
      // 2. Серверге жіберу (Mokky.dev)
      const response = await axios.post('https://c94d09931516c176.mokky.dev/users', {
        name: formData.name,
        username: formData.nickname, // Mokky-де 'username' деп сақтаған ыңғайлы
        contact: formData.contact,
        password: formData.password
      });

      if (response.status === 201) {
        // 3. Сәтті болса, App.js-ке мәліметті береміз
        // response.data — бұл серверден келген жаңа пайдаланушы (оның ішінде ID бар)
        onAuth(response.data); 

        alert("Тіркелу сәтті аяқталды!");
        navigate('/'); 
      }
    } catch (error) {
      console.error("Тіркелу қатесі:", error);
      
      // Егер Mokky-де уникальдік орнатылған болса (мысалы, бірдей никнейм болса)
      if (error.response && error.response.status === 400) {
        alert("Бұл никнейм бос емес. Басқасын таңдаңыз.");
      } else {
        alert("Серверге сақтау мүмкін болмады. Интернетті тексеріңіз.");
      }
    }
  };

  return (
    <div className="container" style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '80vh',
      backgroundColor: '#ffffff' 
    }}>
      <div style={{ 
        backgroundColor: '#f9f9f9', 
        padding: '40px', 
        borderRadius: '20px', 
        width: '100%', 
        maxWidth: '400px',
        border: '1px solid #eee',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)'
      }}>
        <h2 style={{ color: '#00b140', textAlign: 'center', marginBottom: '30px', fontWeight: 'bold' }}>
          Тіркелу
        </h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ color: '#555', fontSize: '14px', fontWeight: '500' }}>Атыңыз:</label>
            <input 
              type="text" 
              name="name"
              placeholder="Атыңызды енгізіңіз"
              value={formData.name}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ color: '#555', fontSize: '14px', fontWeight: '500' }}>Никнейм:</label>
            <input 
              type="text" 
              name="nickname"
              placeholder="username"
              value={formData.nickname}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ color: '#555', fontSize: '14px', fontWeight: '500' }}>Эмайл немесе телефон:</label>
            <input 
              type="text" 
              name="contact"
              placeholder="example@mail.com"
              value={formData.contact}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <label style={{ color: '#555', fontSize: '14px', fontWeight: '500' }}>Құпия сөз:</label>
            <input 
              type="password" 
              name="password"
              placeholder="********"
              value={formData.password}
              onChange={handleChange}
              style={inputStyle}
            />
          </div>

          <button type="submit" style={{ 
            marginTop: '20px', 
            padding: '14px', 
            fontSize: '16px',
            fontWeight: 'bold',
            backgroundColor: '#00b140',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#008a32'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#00b140'}
          >
            Тіркелу
          </button>
        </form>

        <p style={{ color: '#999', fontSize: '12px', textAlign: 'center', marginTop: '20px' }}>
          Тіркелу арқылы сіз біздің ережелермен келісесіз.
        </p>
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '12px',
  borderRadius: '8px',
  border: '1px solid #ddd',
  backgroundColor: '#ffffff',
  color: '#333',
  outline: 'none',
  fontSize: '14px',
  transition: '0.3s',
  borderFocus: '1px solid #00b140'
};

export default RegisterPage;