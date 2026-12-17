import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

const CartPage = () => {
  const [cart, setCart] = useState(null);
  const navigate = useNavigate();

  const fetchCart = () => {
    api.get('/cart').then(res => setCart(res.data)).catch(() => navigate('/login'));
  };

  useEffect(() => { fetchCart(); }, []);

  const removeItem = (id) => {
    api.delete(`/cart/items/${id}`).then(fetchCart);
  };

  const createOrder = async () => {
    const address = prompt('Введите адрес доставки:');
    if (!address) return;
    try {
      await api.post('/orders', { address });
      alert('Заказ оформлен!');
      navigate('/');
    } catch { alert('Ошибка оформления'); }
  };

  if (!cart || cart.items.length === 0) return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h2>Корзина пуста</h2>
      <Link to="/catalog">Перейти в каталог</Link>
    </div>
  );

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Корзина</h1>
      {cart.items.map(item => (
        <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #eee' }}>
          <div>
            <h3>{item.product.name}</h3>
            <p>{Number(item.product.price).toLocaleString()} ₽ × {item.quantity}</p>
          </div>
          <button onClick={() => removeItem(item.id)} style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer' }}>Удалить</button>
        </div>
      ))}
      <h2 style={{ textAlign: 'right' }}>Итого: {Number(cart.total).toLocaleString()} ₽</h2>
      <button onClick={createOrder} style={{ background: '#27ae60', color: 'white', border: 'none', padding: '1rem', borderRadius: '8px', fontSize: '1.1rem', cursor: 'pointer', width: '100%', marginTop: '1rem' }}>Оформить заказ</button>
    </div>
  );
};

export default CartPage;