import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    api.get(`/products/${id}`).then(res => setProduct(res.data)).catch(() => setProduct(null));
  }, [id]);

  const addToCart = async () => {
    if (!localStorage.getItem('token')) { alert('Войдите в аккаунт'); return; }
    try {
      await api.post('/cart/items', { product_id: product.id, quantity: 1 });
      alert('Добавлено в корзину!');
      navigate('/cart');
    } catch { alert('Ошибка'); }
  };

  if (!product) return <div style={{ padding: '2rem' }}>Товар не найден</div>;

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto', display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      <img src={product.image_url || 'https://via.placeholder.com/400x300?text=No+Image'} alt={product.name}
           style={{ width: '100%', maxWidth: '400px', borderRadius: '12px' }} />
      <div style={{ flex: 1 }}>
        <h1>{product.name}</h1>
        {product.category && <p>Категория: {product.category.name}</p>}
        <p>{product.description}</p>
        <p style={{ color: '#e67e22', fontWeight: 'bold', fontSize: '1.5rem' }}>{Number(product.price).toLocaleString()} ₽</p>
        <p>В наличии: {product.stock} шт.</p>
        <button onClick={addToCart} style={{ background: '#1e2a38', color: 'white', border: 'none', padding: '0.8rem 1.5rem', borderRadius: '8px', fontSize: '1rem', cursor: 'pointer', marginTop: '1rem' }}>Добавить в корзину</button>
      </div>
    </div>
  );
};

export default ProductPage;