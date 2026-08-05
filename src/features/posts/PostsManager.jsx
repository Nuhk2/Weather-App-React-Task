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
    <section className="card border-0 shadow-lg my-4">
      <div className="card-header bg-dark text-white py-4 px-4">
        <div className="d-flex flex-column flex-md-row justify-content-between gap-3 align-items-start align-items-md-center">
          <div>
            <h2 className="h5 mb-1">Local Posts CRUD</h2>
            <p className="mb-0 text-white-75">
              Posts are stored in your browser's local storage. Create, edit, and delete freely — data persists across page reloads.
            </p>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <span className="badge bg-success py-2 px-3">
              <i className="me-1">💾</i> Stored Locally
            </span>
            <span className="badge bg-primary py-2 px-3">Lazy loaded via Suspense</span>
          </div>
        </div>
      </div>

      <div className="card-body p-4">
        <div className="mb-4">
          {statusMessage && (
            <div className={`alert alert-${statusType} mb-3 d-flex justify-content-between align-items-start`} role="alert">
              <span>{statusMessage}</span>
              <button
                type="button"
                className="btn-close ms-3 flex-shrink-0"
                aria-label="Dismiss"
                onClick={() => setStatusMessage('')}
              />
            </div>
          )}

          {isError && (
            <div className="alert alert-danger" role="alert">
              Failed to seed posts from JSONPlaceholder. You can still create posts manually below.
            </div>
          )}

          {fetchError && !isError && (
            <div className="alert alert-warning" role="alert">
              {String(fetchError.error || fetchError.status || 'Unknown fetch error')}
            </div>
          )}
        </div>

        <div className="row g-4">
          {/* ── Form ── */}
          <div className="col-12 col-xl-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h3 className="h6 mb-3">{selectedPost ? 'Edit Post' : 'Create New Post'}</h3>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="post-title" className="form-label">Title</label>
                    <input
                      id="post-title"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      disabled={isBusy}
                      placeholder="Post title…"
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="post-body" className="form-label">Body</label>
                    <textarea
                      id="post-body"
                      className="form-control"
                      value={body}
                      rows={6}
                      onChange={(e) => setBody(e.target.value)}
                      disabled={isBusy}
                      placeholder="Post body…"
                    />
                  </div>

                  <div className="d-flex flex-column flex-sm-row gap-2">
                    <button type="submit" className="btn btn-primary" disabled={isBusy}>
                      {selectedPost
                        ? updateResult.isLoading ? 'Saving…' : 'Save Changes'
                        : addResult.isLoading ? 'Creating…' : 'Create Post'}
                    </button>
                    {selectedPost && (
                      <button type="button" className="btn btn-outline-secondary" onClick={resetForm} disabled={isBusy}>
                        Cancel
                      </button>
                    )}
                    <button type="button" className="btn btn-outline-secondary ms-auto" onClick={resetForm} disabled={isBusy}>
                      Clear
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>

          {/* ── Table ── */}
          <div className="col-12 col-xl-8">
            <div className="table-responsive shadow-sm border rounded">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" style={{ width: '60px' }}>ID</th>
                    <th scope="col">Title</th>
                    <th scope="col">Body</th>
                    <th scope="col" className="text-end">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {isLoading || isFetching ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5">
                        <div className="spinner-border text-secondary" role="status">
                          <span className="visually-hidden">Loading posts…</span>
                        </div>
                        <div className="mt-2 text-muted">Loading posts…</div>
                      </td>
                    </tr>
                  ) : visiblePosts.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center py-5 text-muted">
                        No posts yet. Create one using the form.
                      </td>
                    </tr>
                  ) : (
                    visiblePosts.map((post) => (
                      <tr key={post.id}>
                        <td>
                          <span className="text-muted" style={{ fontSize: '0.85rem' }}>{post.id}</span>
                          {post.local && (
                            <span className="badge bg-success-subtle text-success ms-1" style={{ fontSize: '0.7rem' }}>new</span>
                          )}
                        </td>
                        <td>{post.title}</td>
                        <td className="text-truncate" style={{ maxWidth: '320px' }}>{post.body}</td>
                        <td className="text-end">
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() => handleEdit(post)}
                            disabled={isBusy}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDelete(post.id)}
                            disabled={isBusy}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* ── Footer ── */}
            <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mt-3">
              <p className="text-muted mb-0 fst-italic" style={{ fontSize: '0.92rem' }}>
                Showing {showingFrom}–{showingTo} of {totalPosts} posts · stored locally
              </p>
              <div className="d-flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleBulkDelete}
                  disabled={isBusy || visiblePosts.length === 0}
                >
                  Delete Visible
                </button>
                <div className="btn-group" role="group" aria-label="Posts pagination">
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setPage((c) => Math.max(1, c - 1))}
                    disabled={page === 1 || isBusy}
                  >
                    Previous
                  </button>
                  <button type="button" className="btn btn-outline-secondary btn-sm" disabled>
                    Page {page} of {totalPages}
                  </button>
                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm"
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
