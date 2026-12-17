import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
    window.location.reload();
  };

  const navStyle = { color: '#ccc', margin: '0 12px', textDecoration: 'none', fontSize: '1rem' };
  const btnStyle = { background: '#e67e22', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '6px', cursor: 'pointer', marginLeft: '12px' };

  return (
    <header style={{
      background: '#1e2a38', color: 'white', padding: '1rem 2rem',
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap'
    }}>
      <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.8rem', fontWeight: 'bold' }}>AsianSklad</Link>
      <nav>
        <Link to="/" style={navStyle}>Главная</Link>
        <Link to="/catalog" style={navStyle}>Каталог</Link>
        <Link to="/cart" style={navStyle}>Корзина</Link>
        {token ? (
          <button onClick={logout} style={btnStyle}>Выйти</button>
        ) : (
          <Link to="/login" style={navStyle}>Войти</Link>
        )}
      </nav>
    </header>
  );
};

export default Header;