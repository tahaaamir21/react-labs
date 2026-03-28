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
    <div className="home-container">
      <header className="home-hero">
        <p className="home-kicker">Frontend Practice Workspace</p>
        <h1 className="home-title">React Labs Collection</h1>
        <p className="home-subtitle">12 mini-projects with routing, state, forms, and reusable UI patterns.</p>
      </header>
      <div className="labs-grid">
        {labs.map((lab) => (
          <Link to={lab.path} key={lab.path} className="lab-link" aria-label={lab.name}>
            <article className="lab-card" style={{ borderTopColor: lab.color }}>
              <div className="lab-card-top">
                <span className="lab-badge" style={{ backgroundColor: lab.color }}>{lab.name.split('.')[0]}</span>
              </div>
              <h3 className="lab-card-title" style={{ color: lab.color }}>{lab.name.replace(/^\d+\.\s*/, '')}</h3>
              <p className="lab-card-desc">{lab.desc}</p>
              <div className="lab-card-cta" aria-hidden="true">
                Explore lab
                <span className="lab-card-arrow">→</span>
              </div>
            </article>
          </Link>
        ))}
      </div>
      <section className="home-footer-note" aria-label="Learning outcome">
        <p>
          Each lab focuses on practical React patterns you can reuse in larger projects.
        </p>
      </section>
    </div>
  );
}

function BackIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className="back-icon">
      <path d="M14.5 5.5 8 12l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BackButton() {
  return (
    <Link to="/" className="back-btn">
      <BackIcon />
      Back to all labs
    </Link>
  );
}

function App() {
  return (
    <Router>
      <div className="app-shell">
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
