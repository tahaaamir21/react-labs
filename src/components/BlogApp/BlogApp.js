import React from 'react';
import { Routes, Route, Link, useParams } from 'react-router-dom';

const POSTS = [
  { id: 1, title: 'Getting Started with React', excerpt: 'Learn the basics of React including components, props, and state.', content: 'React is a JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components". React has been designed from the start for gradual adoption, and you can use as little or as much React as you need. Whether you want to get a taste of React, add some interactivity to a simple HTML page, or start a complex React-powered app, this guide will help you get started.', author: 'Alice', date: '2025-01-15', tag: 'React' },
  { id: 2, title: 'Understanding React Hooks', excerpt: 'Deep dive into useState, useEffect, and custom hooks.', content: 'Hooks are a new addition in React 16.8. They let you use state and other React features without writing a class. Hooks are functions that let you "hook into" React state and lifecycle features from function components. Hooks don\'t work inside classes — they let you use React without classes. The useState hook lets you add state to functional components. When you call useState, you are telling React that you want this component to remember something.', author: 'Bob', date: '2025-01-22', tag: 'React' },
  { id: 3, title: 'CSS Grid vs Flexbox', excerpt: 'When to use Grid and when to use Flexbox for layouts.', content: 'CSS Grid and Flexbox are both powerful layout systems available in CSS. Flexbox is a one-dimensional layout method for laying out items in rows or columns. Grid is a two-dimensional layout method that lets you create complex layouts. Use Flexbox when you need to align items in a single row or column, and use Grid when you need to create complex two-dimensional layouts with rows and columns.', author: 'Charlie', date: '2025-02-01', tag: 'CSS' },
  { id: 4, title: 'JavaScript ES6 Features', excerpt: 'Arrow functions, destructuring, spread operator and more.', content: 'ES6, also known as ECMAScript 2015, introduced many new features to JavaScript. Arrow functions provide a concise way to write functions. Destructuring allows you to extract values from arrays or objects. The spread operator allows you to expand elements. Template literals make string interpolation easy. Let and const provide block-scoped variable declarations. These features make JavaScript more readable and easier to write.', author: 'Diana', date: '2025-02-10', tag: 'JavaScript' },
];

function PostList() {
  return (
    <div>
      <h2 style={{ color: '#2c3e50', marginBottom: 15 }}>All Posts</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 15 }}>
        {POSTS.map(post => (
          <Link to={`${post.id}`} key={post.id} style={{ textDecoration: 'none' }}>
            <div className="card" style={{ borderTop: '4px solid #795548', height: '100%' }}>
              <span style={{ background: '#795548', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.75rem' }}>{post.tag}</span>
              <h3 style={{ color: '#2c3e50', margin: '10px 0 8px' }}>{post.title}</h3>
              <p style={{ color: '#666', fontSize: '0.9rem', marginBottom: 10 }}>{post.excerpt}</p>
              <p style={{ color: '#999', fontSize: '0.8rem' }}>By {post.author} | {post.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function PostDetail() {
  const { id } = useParams();
  const post = POSTS.find(p => p.id === parseInt(id));

  if (!post) return <div className="card"><p>Post not found.</p></div>;

  return (
    <div>
      <Link to="/blog" style={{ color: '#795548', textDecoration: 'none', fontSize: '0.9rem' }}>← Back to all posts</Link>
      <div className="card" style={{ marginTop: 10 }}>
        <span style={{ background: '#795548', color: '#fff', padding: '2px 10px', borderRadius: 12, fontSize: '0.75rem' }}>{post.tag}</span>
        <h2 style={{ color: '#2c3e50', margin: '10px 0' }}>{post.title}</h2>
        <p style={{ color: '#999', fontSize: '0.85rem', marginBottom: 20 }}>By {post.author} | {post.date}</p>
        <p style={{ color: '#444', lineHeight: 1.8, fontSize: '1rem' }}>{post.content}</p>
      </div>
    </div>
  );
}

function BlogApp() {
  return (
    <div className="page-container">
      <h1 className="page-title">Blog Mini-App</h1>
      <Routes>
        <Route index element={<PostList />} />
        <Route path=":id" element={<PostDetail />} />
      </Routes>
    </div>
  );
}

export default BlogApp;
