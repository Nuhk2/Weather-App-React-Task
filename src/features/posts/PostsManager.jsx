import React, { useEffect, useMemo, useState } from 'react';
import {
  useAddPostMutation,
  useDeletePostMutation,
  useDeletePostsMutation,
  useGetPostsQuery,
  useUpdatePostMutation,
} from './postsApi';

const PAGE_SIZE = 10;

export default function PostsManager() {
  const [selectedPost, setSelectedPost] = useState(null);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState('info'); // 'info' | 'success' | 'danger'
  const [page, setPage] = useState(1);

  const {
    data: posts = [],
    error: fetchError,
    isFetching,
    isLoading,
    isError,
  } = useGetPostsQuery();

  const [addPost, addResult] = useAddPostMutation();
  const [updatePost, updateResult] = useUpdatePostMutation();
  const [deletePost, deleteResult] = useDeletePostMutation();
  const [deletePosts] = useDeletePostsMutation();

  const totalPosts = posts.length;
  const totalPages = Math.max(1, Math.ceil(totalPosts / PAGE_SIZE));
  const visiblePosts = useMemo(
    () => posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE),
    [posts, page],
  );

  const showingFrom = totalPosts === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const showingTo = Math.min(totalPosts, page * PAGE_SIZE);

  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const isBusy = useMemo(
    () => isFetching || addResult.isLoading || updateResult.isLoading || deleteResult.isLoading,
    [isFetching, addResult.isLoading, updateResult.isLoading, deleteResult.isLoading],
  );

  function notify(msg, type = 'info') {
    setStatusMessage(msg);
    setStatusType(type);
  }

  useEffect(() => {
    if (addResult.isSuccess) {
      notify('Post created and saved locally.', 'success');
      resetForm();
      setPage(1);
    }
    if (updateResult.isSuccess) {
      notify('Post updated and saved locally.', 'success');
      resetForm();
    }
    if (deleteResult.isSuccess) {
      notify('Post deleted from local storage.', 'success');
      if (visiblePosts.length === 1 && page > 1) setPage(page - 1);
    }
    if (addResult.isError) {
      notify(`Create failed: ${String(addResult.error?.error || 'Unknown error.')}`, 'danger');
    }
    if (updateResult.isError) {
      notify(`Update failed: ${String(updateResult.error?.error || 'Unknown error.')}`, 'danger');
    }
    if (deleteResult.isError) {
      notify(`Delete failed: ${String(deleteResult.error?.error || 'Unknown error.')}`, 'danger');
    }
  }, [addResult, updateResult, deleteResult, page, visiblePosts.length]);

  function resetForm() {
    setSelectedPost(null);
    setTitle('');
    setBody('');
  }

  function handleEdit(post) {
    setSelectedPost(post);
    setTitle(post.title || '');
    setBody(post.body || '');
    notify('Editing post — changes are saved to local storage only.');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedBody = body.trim();

    if (!trimmedTitle || !trimmedBody) {
      notify('Title and body are required.', 'danger');
      return;
    }

    if (selectedPost) {
      await updatePost({ id: selectedPost.id, title: trimmedTitle, body: trimmedBody, userId: selectedPost.userId || 1 });
    } else {
      await addPost({ title: trimmedTitle, body: trimmedBody, userId: 1 });
    }
  }

  function handleDelete(postId) {
    if (!window.confirm('Delete this post from local storage?')) return;
    deletePost(postId);
  }

  function handleBulkDelete() {
    if (visiblePosts.length === 0) {
      notify('No visible posts to delete.');
      return;
    }
    if (!window.confirm(`Delete ${visiblePosts.length} visible post(s) from local storage?`)) return;
    deletePosts(visiblePosts.map((p) => p.id));
    notify(`${visiblePosts.length} post(s) deleted from local storage.`, 'success');
    if (page > 1 && visiblePosts.length === posts.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).length) {
      setPage(page - 1);
    }
  }

  return (
    <section className="glass-panel p-4 my-4">
      {/* Toast / Notification Banner */}
      {statusMessage && (
        <div
          className="alert mb-4 d-flex justify-content-between align-items-center rounded-3 p-3"
          style={{
            background:
              statusType === 'success'
                ? 'var(--pastel-emerald-bg)'
                : statusType === 'danger'
                ? 'var(--pastel-rose-bg)'
                : 'var(--pastel-indigo-bg)',
            color:
              statusType === 'success'
                ? 'var(--pastel-emerald-text)'
                : statusType === 'danger'
                ? 'var(--pastel-rose-text)'
                : 'var(--pastel-indigo-text)',
            border:
              statusType === 'success'
                ? '1px solid var(--pastel-emerald-border)'
                : statusType === 'danger'
                ? '1px solid var(--pastel-rose-border)'
                : '1px solid var(--pastel-indigo-border)',
          }}
          role="alert"
        >
          <div className="d-flex align-items-center gap-2 font-mono" style={{ fontSize: '0.875rem', fontWeight: 500 }}>
            <i className={`bi ${statusType === 'success' ? 'bi-check-circle-fill' : statusType === 'danger' ? 'bi-exclamation-triangle-fill' : 'bi-info-circle-fill'}`}></i>
            <span>{statusMessage}</span>
          </div>
          <button
            type="button"
            className="btn-close ms-3 flex-shrink-0"
            aria-label="Dismiss"
            onClick={() => setStatusMessage('')}
          />
        </div>
      )}

      {isError && (
        <div className="alert mb-4" style={{ background: 'var(--pastel-rose-bg)', color: 'var(--pastel-rose-text)', border: '1px solid var(--pastel-rose-border)' }} role="alert">
          Failed to seed posts from JSONPlaceholder. You can still create posts manually below.
        </div>
      )}

      {fetchError && !isError && (
        <div className="alert mb-4" style={{ background: 'var(--pastel-amber-bg)', color: 'var(--pastel-amber-text)', border: '1px solid var(--pastel-amber-border)' }} role="alert">
          {String(fetchError.error || fetchError.status || 'Unknown fetch error')}
        </div>
      )}

      <div className="row g-4">
        {/* ── Form Section ── */}
        <div className="col-12 col-xl-4">
          <div className="glass-card p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom" style={{ borderColor: 'var(--glass-border)' }}>
              <h3 className="h6 mb-0 font-mono fw-bold text-uppercase tracking-wider d-flex align-items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                <i className={`bi ${selectedPost ? 'bi-pencil-square' : 'bi-plus-circle-fill'}`} style={{ color: selectedPost ? '#d97706' : '#6366f1' }}></i>
                <span>{selectedPost ? 'Edit Post' : 'Create New Post'}</span>
              </h3>
              {selectedPost && (
                <span
                  className="badge font-mono"
                  style={{
                    background: 'var(--pastel-amber-bg)',
                    color: 'var(--pastel-amber-text)',
                    border: '1px solid var(--pastel-amber-border)',
                    fontSize: '0.7rem',
                  }}
                >
                  ID #{selectedPost.id}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="post-title" className="form-label font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  POST TITLE
                </label>
                <input
                  id="post-title"
                  className="form-control glass-input"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={isBusy}
                  placeholder="Enter a descriptive title..."
                />
              </div>

              <div className="mb-4">
                <label htmlFor="post-body" className="form-label font-mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  POST CONTENT BODY
                </label>
                <textarea
                  id="post-body"
                  className="form-control glass-input"
                  value={body}
                  rows={6}
                  onChange={(e) => setBody(e.target.value)}
                  disabled={isBusy}
                  placeholder="Type post body content..."
                />
              </div>

              <div className="d-flex flex-wrap gap-2">
                <button type="submit" className="btn btn-godly-primary px-3 py-2 flex-grow-1" disabled={isBusy}>
                  {selectedPost
                    ? updateResult.isLoading ? 'Saving…' : 'Save Changes'
                    : addResult.isLoading ? 'Creating…' : 'Create Post'}
                </button>
                {selectedPost && (
                  <button type="button" className="btn btn-godly-outline px-3 py-2" onClick={resetForm} disabled={isBusy}>
                    Cancel
                  </button>
                )}
                <button type="button" className="btn btn-godly-outline px-3 py-2" onClick={resetForm} disabled={isBusy}>
                  Clear
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* ── Table Section ── */}
        <div className="col-12 col-xl-8">
          <div className="glass-card overflow-hidden">
            <div className="table-responsive">
              <table className="table table-custom align-middle mb-0">
                <thead>
                  <tr>
                    <th scope="col" style={{ width: '70px' }} className="ps-4">ID</th>
                    <th scope="col" style={{ width: '30%' }}>Title</th>
                    <th scope="col">Body</th>
                    <th scope="col" className="text-end pe-4">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5">
                        <div className="spinner-border mb-2" style={{ color: '#6366f1' }} role="status">
                          <span className="visually-hidden">Loading posts…</span>
                        </div>
                        <div className="font-mono" style={{ color: 'var(--text-secondary)' }}>Fetching posts index…</div>
                      </td>
                    </tr>
                  ) : visiblePosts.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
                        <i className="bi bi-inbox fs-2 d-block mb-2 text-muted"></i>
                        No posts found in local storage. Create one using the form.
                      </td>
                    </tr>
                  ) : (
                    visiblePosts.map((post) => (
                      <tr key={post.id}>
                        <td className="ps-4 font-mono">
                          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>#{post.id}</span>
                          {post.local && (
                            <span
                              className="badge ms-1"
                              style={{
                                background: 'var(--pastel-emerald-bg)',
                                color: 'var(--pastel-emerald-text)',
                                border: '1px solid var(--pastel-emerald-border)',
                                fontSize: '0.65rem',
                              }}
                            >
                              new
                            </span>
                          )}
                        </td>
                        <td className="fw-semibold" style={{ color: 'var(--text-primary)' }}>{post.title}</td>
                        <td className="text-truncate" style={{ maxWidth: '280px', fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{post.body}</td>
                        <td className="text-end pe-4">
                          <div className="d-inline-flex gap-2">
                            <button
                              type="button"
                              className="btn btn-sm btn-godly-outline px-3"
                              onClick={() => handleEdit(post)}
                              disabled={isBusy}
                            >
                              <i className="bi bi-pencil me-1"></i> Edit
                            </button>
                            <button
                              type="button"
                              className="btn btn-sm px-3"
                              onClick={() => handleDelete(post.id)}
                              disabled={isBusy}
                              style={{
                                background: 'var(--pastel-rose-bg)',
                                color: 'var(--pastel-rose-text)',
                                border: '1px solid var(--pastel-rose-border)',
                                borderRadius: '12px',
                                fontSize: '0.85rem',
                              }}
                            >
                              <i className="bi bi-trash me-1"></i> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* ── Table Footer & Pagination ── */}
            <div className="p-3 p-md-4 border-top d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3" style={{ borderColor: 'var(--glass-border)' }}>
              <p className="mb-0 font-mono" style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                Showing <span className="fw-bold" style={{ color: 'var(--text-primary)' }}>{showingFrom}–{showingTo}</span> of <span className="fw-bold" style={{ color: 'var(--text-primary)' }}>{totalPosts}</span> posts · stored locally
              </p>
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-sm px-3 font-mono"
                  onClick={handleBulkDelete}
                  disabled={isBusy || visiblePosts.length === 0}
                  style={{
                    background: 'var(--pastel-rose-bg)',
                    color: 'var(--pastel-rose-text)',
                    border: '1px solid var(--pastel-rose-border)',
                    borderRadius: '12px',
                  }}
                >
                  <i className="bi bi-trash-fill me-1"></i> Delete Visible
                </button>
                <div className="btn-group" role="group" aria-label="Posts pagination">
                  <button
                    type="button"
                    className="btn btn-godly-outline btn-sm px-3"
                    onClick={() => setPage((c) => Math.max(1, c - 1))}
                    disabled={page === 1 || isBusy}
                  >
                    Previous
                  </button>
                  <button type="button" className="btn btn-godly-outline btn-sm px-3 font-mono" style={{ color: 'var(--text-primary)' }} disabled>
                    Page {page} of {totalPages}
                  </button>
                  <button
                    type="button"
                    className="btn btn-godly-outline btn-sm px-3"
                    onClick={() => setPage((c) => Math.min(totalPages, c + 1))}
                    disabled={page === totalPages || isBusy}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
