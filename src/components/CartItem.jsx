import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementItem, decrementItem, deleteItem } from '../redux/cartSlice';

export default function CartItem({ item }) {
  const dispatch = useDispatch();
  const { product, qty } = item;

  return (
    <div className="cart-item" style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '10px' }}>
      <img src={product.thumbnail} alt={product.name} width="80" />
      <div>
        <h4>{product.name}</h4>
        <p>Unit: ₹{product.price}</p>
        <p>Qty: {qty}</p>
        <div>
          <button onClick={() => dispatch(incrementItem(product.id))}>+</button>
          <button onClick={() => dispatch(decrementItem(product.id))}>-</button>
          <button onClick={() => dispatch(deleteItem(product.id))}>Delete</button>
        </div>
      </div>
    </div>
  );
}
