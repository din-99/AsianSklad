import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    api.get('/products?limit=8').then(res => setProducts(res.data)).catch(console.error);
  }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ background: 'linear-gradient(135deg, #e67e22, #f39c12)', color: 'white', padding: '2rem', borderRadius: '12px', marginBottom: '2rem', textAlign: 'center' }}>
        <h1>Добро пожаловать в AsianSklad!</h1>
        <p>Скидки до 30% на технику</p>
      </div>
      <h2>Популярные товары</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem', marginTop: '1rem' }}>
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
};

export default HomePage;