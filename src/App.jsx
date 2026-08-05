import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PostsPage from './pages/PostsPage';
import AppNavbar from './components/AppNavbar';

export default function App() {
  return (
    <div className="min-vh-100 d-flex flex-column py-3 py-md-4 px-3 px-md-4" style={{ maxWidth: '1400px', margin: '0 auto' }}>
      <AppNavbar />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/posts" element={<PostsPage />} />
        </Routes>
      </main>

      <footer className="mt-5 pt-4 border-top border-secondary border-opacity-10 text-center text-md-between d-flex flex-column flex-md-row align-items-center justify-content-between gap-3 text-secondary" style={{ fontSize: '0.85rem' }}>
        <div>
          <span className="fw-semibold text-light">Aetheria Telemetry Studio</span> · Atmospheric dashboard & local storage engine
        </div>
        <div className="d-flex align-items-center gap-3">
          <span>Powered by <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className="gradient-text fw-bold text-decoration-none">Open-Meteo API</a></span>
          <span>·</span>
          <span>Redux Toolkit & RTK Query</span>
        </div>
      </footer>
    </div>
  );
}
