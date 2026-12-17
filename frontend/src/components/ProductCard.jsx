import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => (
  <div style={{
    background: 'white', borderRadius: '12px', overflow: 'hidden',
    boxShadow: '0 4px 12px rgba(0,0,0,0.08)', transition: 'transform 0.2s'
  }}>
    <Link to={`/product/${product.id}`}>
      <img src={product.image_url || 'https://via.placeholder.com/300x200?text=No+Image'} alt={product.name}
           style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
    </Link>
    <div style={{ padding: '1rem' }}>
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: '#333' }}>
        <h3 style={{ marginBottom: '0.5rem' }}>{product.name}</h3>
      </Link>
      <p style={{ color: '#e67e22', fontWeight: 'bold', fontSize: '1.2rem' }}>
        {Number(product.price).toLocaleString()} ₽
      </p>
    </div>
  </div>
);

export default ProductCard;