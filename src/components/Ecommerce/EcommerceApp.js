import React, { useState } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';

const PRODUCTS = [
  { id: 1, name: 'Laptop Pro', price: 999, image: 'https://placehold.co/250x180/3498db/fff?text=Laptop' },
  { id: 2, name: 'Wireless Mouse', price: 29, image: 'https://placehold.co/250x180/2ecc71/fff?text=Mouse' },
  { id: 3, name: 'Mechanical Keyboard', price: 79, image: 'https://placehold.co/250x180/e74c3c/fff?text=Keyboard' },
  { id: 4, name: 'USB-C Hub', price: 45, image: 'https://placehold.co/250x180/9b59b6/fff?text=USB+Hub' },
  { id: 5, name: 'Monitor 27"', price: 349, image: 'https://placehold.co/250x180/f39c12/fff?text=Monitor' },
  { id: 6, name: 'Webcam HD', price: 65, image: 'https://placehold.co/250x180/1abc9c/fff?text=Webcam' },
];

function Home() {
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h2 style={{ color: '#2c3e50', marginBottom: 10 }}>Welcome to TechStore</h2>
      <p style={{ color: '#666', marginBottom: 20 }}>Your one-stop shop for tech gear</p>
      <Link to="products" className="btn btn-primary" style={{ textDecoration: 'none' }}>Browse Products</Link>
    </div>
  );
}

function Products({ addToCart }) {
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Products</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 15 }}>
        {PRODUCTS.map(p => (
          <div key={p.id} className="card" style={{ textAlign: 'center' }}>
            <img src={p.image} alt={p.name} style={{ width: '100%', borderRadius: 8, marginBottom: 10 }} />
            <h4 style={{ margin: '0 0 4px', color: '#2c3e50' }}>{p.name}</h4>
            <p style={{ color: '#27ae60', fontWeight: 'bold', margin: '4px 0' }}>${p.price}</p>
            <button className="btn btn-primary" onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cart({ cart, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Shopping Cart</h2>
      {cart.length === 0 ? (
        <div className="card"><p style={{ color: '#999', textAlign: 'center' }}>Cart is empty</p></div>
      ) : (
        <div className="card">
          {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #eee' }}>
              <div>
                <strong>{item.name}</strong> <span style={{ color: '#999' }}>x{item.qty}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ color: '#27ae60' }}>${(item.price * item.qty).toFixed(2)}</span>
                <button className="btn btn-danger" style={{ padding: '4px 10px', fontSize: '0.8rem' }} onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 15, textAlign: 'right', fontSize: '1.2rem' }}>
            <strong>Total: ${total.toFixed(2)}</strong>
          </div>
          <div style={{ marginTop: 10, textAlign: 'right' }}>
            <Link to="../checkout" className="btn btn-success" style={{ textDecoration: 'none' }}>Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </div>
  );
}

function Checkout({ cart, clearCart }) {
  const navigate = useNavigate();
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 40 }}>
        <h2 style={{ color: '#27ae60', marginBottom: 10 }}>Order Placed!</h2>
        <p style={{ color: '#666' }}>Thank you for your purchase.</p>
        <button className="btn btn-primary" style={{ marginTop: 15 }} onClick={() => navigate('../products')}>Continue Shopping</button>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>Checkout</h2>
      <div className="card">
        <p style={{ marginBottom: 15 }}>Items: {cart.length} | Total: <strong>${total.toFixed(2)}</strong></p>
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10 }}>
          <input placeholder="Full Name" required />
          <input placeholder="Email" type="email" required />
          <input placeholder="Address" required />
          <input placeholder="Card Number" required />
          <button className="btn btn-success" type="submit">Place Order</button>
        </form>
      </div>
    </div>
  );
}

function EcommerceApp() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart(prev => prev.filter(item => item.id !== id));
  const clearCart = () => setCart([]);

  return (
    <div className="page-container">
      <h1 className="page-title">Multi-Page E-commerce</h1>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginBottom: 20 }}>
        <Link to="/ecommerce" className="btn btn-secondary" style={{ textDecoration: 'none' }}>Home</Link>
        <Link to="/ecommerce/products" className="btn btn-primary" style={{ textDecoration: 'none' }}>Products</Link>
        <Link to="/ecommerce/cart" className="btn btn-warning" style={{ textDecoration: 'none' }}>
          Cart ({cart.reduce((s, i) => s + i.qty, 0)})
        </Link>
      </div>
      <Routes>
        <Route index element={<Home />} />
        <Route path="products" element={<Products addToCart={addToCart} />} />
        <Route path="cart" element={<Cart cart={cart} removeFromCart={removeFromCart} />} />
        <Route path="checkout" element={<Checkout cart={cart} clearCart={clearCart} />} />
      </Routes>
    </div>
  );
}

export default EcommerceApp;
