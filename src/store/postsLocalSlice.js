import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'local_posts';
const SEED_DONE_KEY = 'local_posts_seeded';

// ── helpers ──────────────────────────────────────────────────────────────────

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveToStorage(posts) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // quota exceeded or private browsing – fail silently
  }
}

function nextId(posts) {
  if (posts.length === 0) return 1;
  return Math.max(...posts.map((p) => p.id)) + 1;
}

// ── initial state ─────────────────────────────────────────────────────────────
// Posts are loaded from localStorage on startup. If nothing is stored yet the
// slice starts empty; PostsManager seeds it from JSONPlaceholder on first mount.

const initialState = {
  posts: loadFromStorage() ?? [],
  seeded: !!localStorage.getItem(SEED_DONE_KEY),
  error: null,
};

// ── slice ─────────────────────────────────────────────────────────────────────

const postsLocalSlice = createSlice({
  name: 'postsLocal',
  initialState,
  reducers: {
    /** Replace all posts (used for the one-time seed from JSONPlaceholder). */
    seedPosts(state, action) {
      state.posts = action.payload.map((p) => ({ ...p }));
      state.seeded = true;
      saveToStorage(state.posts);
      try { localStorage.setItem(SEED_DONE_KEY, '1'); } catch { /* ignore */ }
    },

    /** Add a brand-new post. Returns a post with a generated local id. */
    addPost(state, action) {
      const { title, body, userId = 1 } = action.payload;
      const newPost = {
        id: nextId(state.posts),
        title,
        body,
        userId,
        local: true,   // flag so UI can distinguish locally-created posts
      };
      state.posts = [newPost, ...state.posts];
      saveToStorage(state.posts);
    },

    /** Update title/body of an existing post by id. */
    updatePost(state, action) {
      const { id, title, body } = action.payload;
      const idx = state.posts.findIndex((p) => p.id === id);
      if (idx !== -1) {
        state.posts[idx] = { ...state.posts[idx], title, body };
        saveToStorage(state.posts);
      }
    },

    /** Remove a single post by id. */
    deletePost(state, action) {
      state.posts = state.posts.filter((p) => p.id !== action.payload);
      saveToStorage(state.posts);
    },

    /** Remove multiple posts by id array. */
    deletePosts(state, action) {
      const ids = new Set(action.payload);
      state.posts = state.posts.filter((p) => !ids.has(p.id));
      saveToStorage(state.posts);
    },

    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  seedPosts,
  addPost,
  updatePost,
  deletePost,
  deletePosts,
  clearError,
} = postsLocalSlice.actions;

// ── selectors ─────────────────────────────────────────────────────────────────

export const selectAllPosts = (state) => state.postsLocal.posts;
export const selectPostsSeeded = (state) => state.postsLocal.seeded;

export default postsLocalSlice.reducer;
