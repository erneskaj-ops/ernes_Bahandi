import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Header from './components/Header';
import HomePage from './components/HomePage';
import CategoryPage from './components/CategoryPage';
import CartPage from './components/CartPage';
import RegisterPage from './components/RegisterPage';
import DetailPage from './components/DetailPage';
import LoginPage from './components/LoginPage'; 
import Footer from './components/Footer';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); // Текущий вошедший пользователь
  const [allProducts, setAllProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const PRODUCTS_URL = 'https://c94d09931516c176.mokky.dev/bahandi';
  const COMMENTS_URL = 'https://c94d09931516c176.mokky.dev/comments';

  // Проверка авторизации при первой загрузке
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

    const fetchData = async () => {
      try {
        const [prodRes, commRes] = await Promise.all([
          axios.get(PRODUCTS_URL),
          axios.get(COMMENTS_URL)
        ]);

        const products = prodRes.data;
        const allComments = commRes.data;

        const dataWithComments = products.map(p => ({
          ...p,
          reviews: allComments.filter(c => c.productId === p.id)
        }));

        setAllProducts(dataWithComments);
      } catch (error) {
        console.error("Деректерді жүктеу кезінде қате кетті:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Функция для входа/регистрации (сохранение в стейт и локалсторадж)
  const handleAuth = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // Функция для выхода
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find(item => item.id === product.id);
      if (found) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const found = prev.find(item => item.id === id);
      if (!found) return prev;
      if (found.quantity === 1) return prev.filter(item => item.id !== id);
      return prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item);
    });
  };

  const addReview = async (productId, newReview) => {
    try {
      const response = await axios.post(COMMENTS_URL, {
        productId: productId,
        name: newReview.name,
        text: newReview.text,
        date: new Date().toLocaleDateString()
      });

      setAllProducts((prevProducts) => 
        prevProducts.map((p) => 
          p.id === productId 
            ? { ...p, reviews: [response.data, ...p.reviews] } 
            : p
        )
      );
    } catch (error) {
      console.error("Пікір сақталмады:", error);
      alert("Пікір қосу кезінде қате шықты!");
    }
  };

  if (isLoading) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '20px' }}>Мәзір жүктелуде...</div>;
  }

  return (
    <Router>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#ffffff', color: '#333' }}>
        {/* Передаем user и функцию logout в Header */}
        <Header 
          cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
          user={user} 
          onLogout={handleLogout} 
        />
        
        <main style={{ flex: '1' }}>
          <Routes>
            <Route path="/" element={<HomePage addToCart={addToCart} products={allProducts} />} />
            <Route 
              path="/category" 
              element={<CategoryPage addToCart={addToCart} products={allProducts} />} 
            />
            <Route path="/cart" element={<CartPage cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />} />
            
            {/* Передаем функцию handleAuth в страницы входа и регистрации */}
            <Route path="/register" element={<RegisterPage onAuth={handleAuth} />} />
            <Route path="/login" element={<LoginPage onAuth={handleAuth} />} />
            
            <Route 
              path="/product/:id" 
              element={<DetailPage products={allProducts} addToCart={addToCart} addReview={addReview} user={user} />} 
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;