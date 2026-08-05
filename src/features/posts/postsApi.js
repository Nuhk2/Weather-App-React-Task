/**
 * postsApi.js — local adapter
 *
 * Exports the same hook names as the old RTK Query postsApi so the rest of
 * the codebase needs minimal changes.  Under the hood everything is stored in
 * the Redux postsLocal slice (which persists to localStorage).
 *
 * Seeding: on first use, posts are fetched once from JSONPlaceholder and
 * stored locally.  After that the network is never touched again.
 */
import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  selectAllPosts,
  selectPostsSeeded,
  seedPosts,
  addPost as addPostAction,
  updatePost as updatePostAction,
  deletePost as deletePostAction,
  deletePosts as deletePostsAction,
} from '../../store/postsLocalSlice';

const JSONPLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/posts';

// ── shared mutation-result shape ──────────────────────────────────────────────
function makeMutationState() {
  return { isLoading: false, isSuccess: false, isError: false, error: null };
}

// ── useGetPostsQuery ──────────────────────────────────────────────────────────
export function useGetPostsQuery() {
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const seeded = useSelector(selectPostsSeeded);

  const [isLoading, setIsLoading] = useState(!seeded);
  const [isError, setIsError] = useState(false);
  const [fetchError, setFetchError] = useState(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (seeded || hasFetched.current) {
      setIsLoading(false);
      return;
    }
    hasFetched.current = true;
    setIsLoading(true);

    fetch(JSONPLACEHOLDER_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        dispatch(seedPosts(data));
        setIsLoading(false);
      })
      .catch((err) => {
        setIsError(true);
        setFetchError({ error: err.message });
        setIsLoading(false);
      });
  }, [seeded, dispatch]);

  return {
    data: posts,
    error: fetchError,
    isFetching: isLoading,
    isLoading: isLoading,
    isError,
  };
}

// ── useAddPostMutation ────────────────────────────────────────────────────────
export function useAddPostMutation() {
  const dispatch = useDispatch();
  const [state, setState] = useState(makeMutationState());

  const trigger = useCallback(
    async (post) => {
      setState({ isLoading: true, isSuccess: false, isError: false, error: null });
      try {
        dispatch(addPostAction(post));
        setState({ isLoading: false, isSuccess: true, isError: false, error: null });
      } catch (err) {
        setState({ isLoading: false, isSuccess: false, isError: true, error: { error: err.message } });
      }
    },
    [dispatch],
  );

  return [trigger, state];
}

// ── useUpdatePostMutation ─────────────────────────────────────────────────────
export function useUpdatePostMutation() {
  const dispatch = useDispatch();
  const [state, setState] = useState(makeMutationState());

  const trigger = useCallback(
    async ({ id, title, body, userId }) => {
      setState({ isLoading: true, isSuccess: false, isError: false, error: null });
      try {
        dispatch(updatePostAction({ id, title, body, userId }));
        setState({ isLoading: false, isSuccess: true, isError: false, error: null });
      } catch (err) {
        setState({ isLoading: false, isSuccess: false, isError: true, error: { error: err.message } });
      }
    },
    [dispatch],
  );

  return [trigger, state];
}

// ── useDeletePostMutation ─────────────────────────────────────────────────────
export function useDeletePostMutation() {
  const dispatch = useDispatch();
  const [state, setState] = useState(makeMutationState());

  const trigger = useCallback(
    async (id) => {
      setState({ isLoading: true, isSuccess: false, isError: false, error: null });
      try {
        dispatch(deletePostAction(id));
        setState({ isLoading: false, isSuccess: true, isError: false, error: null });
      } catch (err) {
        setState({ isLoading: false, isSuccess: false, isError: true, error: { error: err.message } });
      }
    },
    [dispatch],
  );

  return [trigger, state];
}

// ── useDeletePostsMutation (bulk) ─────────────────────────────────────────────
export function useDeletePostsMutation() {
  const dispatch = useDispatch();
  const [state, setState] = useState(makeMutationState());

  const trigger = useCallback(
    async (ids) => {
      setState({ isLoading: true, isSuccess: false, isError: false, error: null });
      try {
        dispatch(deletePostsAction(ids));
        setState({ isLoading: false, isSuccess: true, isError: false, error: null });
      } catch (err) {
        setState({ isLoading: false, isSuccess: false, isError: true, error: { error: err.message } });
      }
    },
    [dispatch],
  );

  return [trigger, state];
}
