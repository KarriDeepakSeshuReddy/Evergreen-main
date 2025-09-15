import React from 'react';
import ProductCard from './ProductCard';
import { plants } from '../data';

export default function ProductList() {
  const categories = [...new Set(plants.map(p => p.category))];

  return (
    <div>
      {categories.map(cat => (
        <div key={cat}>
          <h2>{cat}</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {plants.filter(p => p.category === cat).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      ))}
    </div>
  );
}
