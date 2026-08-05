import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PostsPage from './pages/PostsPage';
import AppNavbar from './components/AppNavbar';

export default function App() {
  return (
    <div className="container py-4">
      <AppNavbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/posts" element={<PostsPage />} />
      </Routes>
    </div>
  );
}
