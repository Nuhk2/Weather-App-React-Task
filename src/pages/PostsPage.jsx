import React, { Suspense, lazy } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';

const PostsManager = lazy(() => import('../features/posts/PostsManager'));

export default function PostsPage() {
  return (
    <div className="py-2" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header Banner */}
      <div className="glass-panel p-4 p-md-5 mb-4 position-relative overflow-hidden">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
          <div>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span
                className="badge font-mono px-3 py-1.5 rounded-pill"
                style={{
                  background: 'var(--pastel-emerald-bg)',
                  color: 'var(--pastel-emerald-text)',
                  border: '1px solid var(--pastel-emerald-border)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                }}
              >
                <i className="bi bi-hdd-network-fill me-1"></i> BROWSER LOCAL STORAGE
              </span>
            </div>
            <h2 className="display-6 fw-extrabold mb-2" style={{ color: 'var(--text-primary)' }}>
              Posts <span className="gradient-text">Management Studio</span>
            </h2>
            <p className="mb-0" style={{ maxWidth: '700px', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>
              Create, update, and remove posts stored locally in your browser state. Changes persist across reloads and are seeded dynamically.
            </p>
          </div>
          <div
            className="d-flex align-items-center gap-2 p-2 px-3 rounded-3"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--glass-border)',
            }}
          >
            <i className="bi bi-database-check fs-4" style={{ color: '#059669' }}></i>
            <div className="font-mono text-end" style={{ fontSize: '0.8rem' }}>
              <span className="d-block fw-bold" style={{ color: 'var(--text-primary)' }}>100% Offline Ready</span>
              <span style={{ color: 'var(--text-muted)' }}>JSONPlaceholder Seed</span>
            </div>
          </div>
        </div>
      </div>

      <ErrorBoundary
        fallback={({ error }) => (
          <div className="glass-panel p-4 text-danger my-4" style={{ background: 'var(--pastel-rose-bg)', border: '1px solid var(--pastel-rose-border)' }}>
            <h4 className="h6 fw-bold mb-2">Could not load posts component</h4>
            <p className="mb-0 font-mono" style={{ fontSize: '0.875rem' }}>{error?.message || 'An unexpected issue occurred.'}</p>
          </div>
        )}
      >
        <Suspense
          fallback={
            <div className="glass-panel text-center py-5 my-4">
              <div className="spinner-border mb-3" style={{ width: '3rem', height: '3rem', color: '#6366f1' }} role="status">
                <span className="visually-hidden">Loading posts manager…</span>
              </div>
              <p className="font-mono mb-0" style={{ color: 'var(--text-secondary)' }}>Lazy loading posts manager component…</p>
            </div>
          }
        >
          <PostsManager />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
