import React from 'react';
import { useSelector } from 'react-redux';
import CartItem from './CartItem';
import { Link } from 'react-router-dom';

export default function CartPage() {
  const items = useSelector(s => s.cart.items);
  const totalCount = useSelector(s => s.cart.totalCount);
  const totalPrice = useSelector(s => s.cart.totalPrice);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Your Cart</h2>
      <p>Total items: {totalCount}</p>
      <p>Total cost: ₹{totalPrice}</p>

      {Object.keys(items).length === 0 && <p>Cart is empty.</p>}

      {Object.values(items).map(item => <CartItem key={item.product.id} item={item} />)}

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => alert('Coming Soon')}>Checkout</button>
        <Link to="/products"><button style={{ marginLeft: '10px' }}>Continue Shopping</button></Link>
      </div>
    </div>
  );
}
