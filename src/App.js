import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CounterWithHistory from './components/CounterWithHistory/CounterWithHistory';
import TodoApp from './components/TodoApp/TodoApp';
import UserRegistration from './components/UserRegistration/UserRegistration';
import ProductCatalog from './components/ProductCatalog/ProductCatalog';
import StudentMarks from './components/StudentMarks/StudentMarks';
import EcommerceApp from './components/Ecommerce/EcommerceApp';
import QuizApp from './components/Quiz/QuizApp';
import TempConverter from './components/TempConverter/TempConverter';
import ShoppingCart from './components/ShoppingCart/ShoppingCart';
import Dashboard from './components/Dashboard/Dashboard';
import BlogApp from './components/BlogApp/BlogApp';
import UniversityPortal from './components/UniversityPortal/UniversityPortal';
import './App.css';

const labs = [
  { path: '/counter', name: '1. Counter with History', desc: 'Increment, decrement, reset + list of past counts', color: '#e74c3c' },
  { path: '/todo', name: '2. Simple Todo App', desc: 'Add, delete, mark done', color: '#e67e22' },
  { path: '/registration', name: '3. User Registration + Cards', desc: 'Form → Add to list of cards', color: '#f1c40f' },
  { path: '/products', name: '4. Product Catalog with Search', desc: 'Filter by name/price', color: '#2ecc71' },
  { path: '/students', name: '5. Student Marks Table', desc: 'Sort by marks, filter by subject', color: '#1abc9c' },
  { path: '/ecommerce', name: '6. Multi-Page E-commerce', desc: 'Home, Products, Cart, Checkout', color: '#3498db' },
  { path: '/quiz', name: '7. Quiz Application', desc: '5 questions, score tracking', color: '#9b59b6' },
  { path: '/temperature', name: '8. Temperature Converter', desc: 'Celsius ↔ Fahrenheit + history', color: '#e91e63' },
  { path: '/cart', name: '9. Shopping Cart', desc: 'Add/remove, quantity, total', color: '#00bcd4' },
  { path: '/dashboard', name: '10. Dashboard with Tabs', desc: 'Profile, Settings, Orders', color: '#ff9800' },
  { path: '/blog', name: '11. Blog Mini-App', desc: 'Posts as cards + detail route', color: '#795548' },
  { path: '/university', name: '12. University Portal', desc: 'Navigation + Students + Forms + Profiles', color: '#607d8b' },
];

function HomePage() {
  return (
    <div style={{ padding: '40px 20px', maxWidth: 1200, margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: 10, color: '#2c3e50' }}>
        React Labs Collection
      </h1>
      <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: 40, fontSize: '1.1rem' }}>
        12 React Mini-Projects — Click any card to explore
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
        gap: 20
      }}>
        {labs.map((lab) => (
          <Link to={lab.path} key={lab.path} style={{ textDecoration: 'none' }}>
            <div className="lab-card" style={{ borderLeftColor: lab.color }}>
              <h3 style={{ margin: '0 0 8px', color: lab.color, fontSize: '1.1rem' }}>{lab.name}</h3>
              <p style={{ margin: 0, color: '#666', fontSize: '0.9rem' }}>{lab.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function BackButton() {
  return (
    <Link to="/" className="back-btn">← Back to All Labs</Link>
  );
}

function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', background: '#f5f6fa' }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/counter" element={<><BackButton /><CounterWithHistory /></>} />
          <Route path="/todo" element={<><BackButton /><TodoApp /></>} />
          <Route path="/registration" element={<><BackButton /><UserRegistration /></>} />
          <Route path="/products" element={<><BackButton /><ProductCatalog /></>} />
          <Route path="/students" element={<><BackButton /><StudentMarks /></>} />
          <Route path="/ecommerce/*" element={<><BackButton /><EcommerceApp /></>} />
          <Route path="/quiz/*" element={<><BackButton /><QuizApp /></>} />
          <Route path="/temperature" element={<><BackButton /><TempConverter /></>} />
          <Route path="/cart" element={<><BackButton /><ShoppingCart /></>} />
          <Route path="/dashboard" element={<><BackButton /><Dashboard /></>} />
          <Route path="/blog/*" element={<><BackButton /><BlogApp /></>} />
          <Route path="/university/*" element={<><BackButton /><UniversityPortal /></>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
