import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CartPage = ({ cart, addToCart, removeFromCart }) => {
    const navigate = useNavigate();
    const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' или 'cash'
    const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

    const handlePayment = () => {
        if (paymentMethod === 'card') {
            alert(`Оплата на сумму ${total} ₸ через карту прошла успешно!`);
        } else {
            alert(`Заказ оформлен! Сумма к оплате наличными курьеру: ${total} ₸`);
        }
        navigate('/');
    };

    return (
        <div className="container">
            <button className="menu-btn" style={{color: 'black', marginBottom: '20px'}} onClick={() => navigate(-1)}>← Назад</button>
            <h1>Оформление заказа</h1>

            {cart.length === 0 ? (
                <p>Ваша корзина пуста</p>
            ) : (
                <div className="cart-content">
                    {/* Список товаров */}
                    <div className="cart-list">
                        {cart.map(item => (
                            <div key={item.id} className="cart-page-item">
                                <img src={item.img} alt={item.name} />
                                <div style={{flex: 1}}>
                                    <h3>{item.name}</h3>
                                    <p>{item.price} ₸</p>
                                </div>
                                <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
                                    <button className="qty-btn" onClick={() => removeFromCart(item.id)}>-</button>
                                    <b>{item.quantity}</b>
                                    <button className="qty-btn" onClick={() => addToCart(item)}>+</button>
                                </div>
                                <b style={{marginLeft: '30px', minWidth: '80px', textAlign: 'right'}}>{item.price * item.quantity} ₸</b>
                            </div>
                        ))}
                    </div>

                    {/* Секция оплаты */}
                    <div className="pay-section" style={{textAlign: 'left', background: '#fff', border: '1px solid #ddd'}}>
                        <h2>Выберите способ оплаты:</h2>
                        
                        <div style={{display: 'flex', gap: '20px', margin: '20px 0'}}>
                            <button 
                                className={`menu-btn ${paymentMethod === 'card' ? 'active-pay' : ''}`}
                                style={{background: paymentMethod === 'card' ? '#00b140' : '#eee', color: paymentMethod === 'card' ? '#white' : 'black', flex: 1}}
                                onClick={() => setPaymentMethod('card')}
                            >
                                💳 Банковская карта
                            </button>
                            <button 
                                className={`menu-btn ${paymentMethod === 'cash' ? 'active-pay' : ''}`}
                                style={{background: paymentMethod === 'cash' ? '#00b140' : '#eee', color: paymentMethod === 'cash' ? '#white' : 'black', flex: 1}}
                                onClick={() => setPaymentMethod('cash')}
                            >
                                💵 Наличными
                            </button>
                        </div>

                        {paymentMethod === 'card' && (
                            <div className="card-form" style={{display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px'}}>
                                <input type="text" placeholder="Номер карты (0000 0000 0000 0000)" style={{padding: '12px', borderRadius: '8px', border: '1px solid #ccc'}} />
                                <div style={{display: 'flex', gap: '10px'}}>
                                    <input type="text" placeholder="ММ/ГГ" style={{padding: '12px', borderRadius: '8px', border: '1px solid #ccc', flex: 1}} />
                                    <input type="text" placeholder="CVV" style={{padding: '12px', borderRadius: '8px', border: '1px solid #ccc', flex: 1}} />
                                </div>
                            </div>
                        )}

                        <div style={{borderTop: '2px solid #eee', paddingTop: '20px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '20px', fontWeight: 'bold', marginBottom: '20px'}}>
                                <span>Итого к оплате:</span>
                                <span style={{color: '#00b140'}}>{total} ₸</span>
                            </div>
                            <button className="add-btn" style={{width: '100%', padding: '20px', fontSize: '18px'}} onClick={handlePayment}>
                                {paymentMethod === 'card' ? 'Оплатить сейчас' : 'Подтвердить заказ'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;