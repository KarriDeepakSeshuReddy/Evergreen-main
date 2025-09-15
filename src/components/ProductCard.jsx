import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(s => s.cart.items);
  const disabled = !!cartItems[product.id];

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.name} width="150" />
      <h4>{product.name}</h4>
      <p>₹{product.price}</p>
      <button onClick={() => dispatch(addToCart(product))} disabled={disabled}>
        {disabled ? 'Added' : 'Add to Cart'}
      </button>
    </div>
  );
}
