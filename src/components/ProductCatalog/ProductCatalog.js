import React, { useState } from 'react';

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 59.99, category: 'Electronics', image: 'https://placehold.co/200x150/3498db/fff?text=Headphones' },
  { id: 2, name: 'Running Shoes', price: 89.99, category: 'Sports', image: 'https://placehold.co/200x150/2ecc71/fff?text=Shoes' },
  { id: 3, name: 'Coffee Maker', price: 34.99, category: 'Home', image: 'https://placehold.co/200x150/e74c3c/fff?text=Coffee' },
  { id: 4, name: 'Backpack', price: 45.00, category: 'Fashion', image: 'https://placehold.co/200x150/9b59b6/fff?text=Backpack' },
  { id: 5, name: 'Smart Watch', price: 199.99, category: 'Electronics', image: 'https://placehold.co/200x150/f39c12/fff?text=Watch' },
  { id: 6, name: 'Yoga Mat', price: 25.00, category: 'Sports', image: 'https://placehold.co/200x150/1abc9c/fff?text=Yoga+Mat' },
  { id: 7, name: 'Desk Lamp', price: 29.99, category: 'Home', image: 'https://placehold.co/200x150/e67e22/fff?text=Lamp' },
  { id: 8, name: 'Sunglasses', price: 15.99, category: 'Fashion', image: 'https://placehold.co/200x150/34495e/fff?text=Sunglasses' },
];

function ProductCatalog() {
  const [search, setSearch] = useState('');
  const [maxPrice, setMaxPrice] = useState(200);
  const [category, setCategory] = useState('All');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filtered = PRODUCTS.filter(p => {
    const matchName = p.name.toLowerCase().includes(search.toLowerCase());
    const matchPrice = p.price <= maxPrice;
    const matchCat = category === 'All' || p.category === category;
    return matchName && matchPrice && matchCat;
  });

  return (
    <div className="page-container">
      <h1 className="page-title">Product Catalog</h1>
      <div className="card" style={{ marginBottom: 20, display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name..." style={{ flex: 1, minWidth: 200 }} />
        <select value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <label style={{ fontSize: '0.85rem', color: '#666' }}>Max Price: ${maxPrice}</label>
          <input type="range" min="0" max="200" value={maxPrice} onChange={e => setMaxPrice(Number(e.target.value))} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 15 }}>
        {filtered.map(p => (
          <div key={p.id} className="card" style={{ textAlign: 'center' }}>
            <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 8, marginBottom: 10 }} />
            <h4 style={{ color: '#2c3e50', marginBottom: 4 }}>{p.name}</h4>
            <p style={{ color: '#27ae60', fontWeight: 'bold', margin: '4px 0' }}>${p.price.toFixed(2)}</p>
            <span style={{ background: '#ecf0f1', padding: '2px 10px', borderRadius: 12, fontSize: '0.8rem', color: '#666' }}>{p.category}</span>
          </div>
        ))}
        {filtered.length === 0 && <p style={{ color: '#999', gridColumn: 'span 4', textAlign: 'center' }}>No products match your filters.</p>}
      </div>
    </div>
  );
}

export default ProductCatalog;
