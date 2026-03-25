import React, { useState } from 'react';

const ITEMS = [
  { id: 1, name: 'Apple', price: 1.5, image: 'https://placehold.co/100x100/e74c3c/fff?text=Apple' },
  { id: 2, name: 'Bread', price: 2.99, image: 'https://placehold.co/100x100/f39c12/fff?text=Bread' },
  { id: 3, name: 'Milk', price: 3.49, image: 'https://placehold.co/100x100/ecf0f1/333?text=Milk' },
  { id: 4, name: 'Cheese', price: 5.99, image: 'https://placehold.co/100x100/f1c40f/fff?text=Cheese' },
  { id: 5, name: 'Chicken', price: 8.99, image: 'https://placehold.co/100x100/e67e22/fff?text=Chicken' },
  { id: 6, name: 'Rice', price: 4.5, image: 'https://placehold.co/100x100/ecf0f1/333?text=Rice' },
];

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const addItem = (item) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) return prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(c => {
      if (c.id !== id) return c;
      const newQty = c.qty + delta;
      return newQty > 0 ? { ...c, qty: newQty } : c;
    }).filter(c => c.qty > 0));
  };

  const removeItem = (id) => setCart(prev => prev.filter(c => c.id !== id));

  const total = cart.reduce((sum, c) => sum + c.price * c.qty, 0);
  const totalItems = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <div className="page-container">
      <h1 className="page-title">Shopping Cart</h1>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div>
          <h3 style={{ color: '#2c3e50', marginBottom: 10 }}>Available Items</h3>
          {ITEMS.map(item => (
            <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10, padding: 12 }}>
              <img src={item.image} alt={item.name} style={{ width: 50, height: 50, borderRadius: 8 }} />
              <div style={{ flex: 1 }}>
                <strong>{item.name}</strong>
                <p style={{ color: '#27ae60', margin: 0, fontSize: '0.9rem' }}>${item.price.toFixed(2)}</p>
              </div>
              <button className="btn btn-primary" style={{ padding: '4px 12px' }} onClick={() => addItem(item)}>+</button>
            </div>
          ))}
        </div>
        <div>
          <h3 style={{ color: '#2c3e50', marginBottom: 10 }}>Cart ({totalItems} items)</h3>
          {cart.length === 0 ? (
            <div className="card"><p style={{ color: '#999', textAlign: 'center' }}>Cart is empty</p></div>
          ) : (
            <>
              {cart.map(item => (
                <div key={item.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, padding: 12 }}>
                  <div style={{ flex: 1 }}>
                    <strong>{item.name}</strong>
                    <p style={{ color: '#666', margin: 0, fontSize: '0.85rem' }}>${item.price.toFixed(2)} each</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button className="btn btn-secondary" style={{ padding: '2px 8px' }} onClick={() => updateQty(item.id, -1)}>-</button>
                    <span style={{ minWidth: 24, textAlign: 'center' }}>{item.qty}</span>
                    <button className="btn btn-secondary" style={{ padding: '2px 8px' }} onClick={() => updateQty(item.id, 1)}>+</button>
                  </div>
                  <span style={{ color: '#27ae60', fontWeight: 'bold', minWidth: 60, textAlign: 'right' }}>${(item.price * item.qty).toFixed(2)}</span>
                  <button className="btn btn-danger" style={{ padding: '2px 8px', fontSize: '0.8rem' }} onClick={() => removeItem(item.id)}>X</button>
                </div>
              ))}
              <div className="card" style={{ marginTop: 10, textAlign: 'right', fontSize: '1.2rem' }}>
                <strong>Total: ${total.toFixed(2)}</strong>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default ShoppingCart;
