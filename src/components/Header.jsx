import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const totalCount = useSelector(s => s.cart.totalCount);

  return (
    <header className="header">
      <div className="brand"><Link to="/">Evergreen</Link></div>
      <nav>
        <Link to="/products">Products</Link>
        <Link to="/cart">Cart</Link>
      </nav>
      <div className="cart-icon">
        <Link to="/cart">🛒 {totalCount > 0 && <span>{totalCount}</span>}</Link>
      </div>
    </header>
  );
}
