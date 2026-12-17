import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const CatalogPage = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchProducts = (searchTerm = '') => {
    setLoading(true);
    api.get(`/products?search=${searchTerm}&limit=50`).then(res => { setProducts(res.data); setLoading(false); }).catch(() => setLoading(false));
  };

  useEffect(() => { fetchProducts(); }, []);

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Каталог</h1>
      <div style={{ display: 'flex', margin: '1rem 0', gap: '0.5rem' }}>
        <input type="text" placeholder="Поиск..." value={search}
               onChange={e => setSearch(e.target.value)} onKeyPress={e => e.key === 'Enter' && fetchProducts(search)}
               style={{ padding: '0.5rem', flex: 1, borderRadius: '4px', border: '1px solid #ccc' }} />
        <button onClick={() => fetchProducts(search)} style={{ padding: '0.5rem 1rem', background: '#e67e22', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Найти</button>
      </div>
      {loading ? <p>Загрузка...</p> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
          {products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default CatalogPage;