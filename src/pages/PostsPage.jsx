import React, { Suspense, lazy } from 'react';
import ErrorBoundary from '../components/ErrorBoundary';

const PostsManager = lazy(() => import('../features/posts/PostsManager'));

export default function PostsPage() {
  return (
    <div className="container py-5 min-vh-100">
      <div className="row gy-4 mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm bg-white">
            <div className="card-body">
              <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
                <div>
                  <h1 className="h3 fw-bold mb-2">Local Posts</h1>
                  <p className="text-muted mb-0">
                    Create, edit, and delete posts stored in your browser's local storage.
                    Data persists across page reloads. On first visit, posts are seeded from
                    JSONPlaceholder as a starting point.
                  </p>
                </div>
                <span className="badge bg-success py-2 px-3 text-uppercase fw-semibold">Local Storage</span>
              </div>

              <div className="mt-3 text-muted">
                All changes — creates, updates, and deletes — are saved immediately to local storage.
                No external API is called after the initial seed.
              </div>
            </div>
          </div>
        </div>
      </div>

      <ErrorBoundary
        fallback={({ error }) => (
          <div className="alert alert-danger shadow-sm" role="alert">
            <h4 className="alert-heading">Could not load posts</h4>
            <p>{error?.message || 'An unexpected issue prevented the posts manager from rendering.'}</p>
          </div>
        )}
      >
        <Suspense
          fallback={
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading posts page…</span>
              </div>
              <p className="text-muted mt-3">Loading posts…</p>
            </div>
          }
        >
          <PostsManager />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}
