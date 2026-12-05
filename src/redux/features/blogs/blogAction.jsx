import {
  setBlog,
  setLoaded,
  setLoading,
  setError,
} from "./blogSlice";

import { getBlog } from "./blogApi";

let fetchBlogPromise = null;

export const getAllBlogs = () => async (dispatch, getState) => {
  const blogState = getState().blog;

  if (!blogState) {
    console.error(
      "Blog reducer is not registered in the Redux store."
    );
    return;
  }

  const { loaded, loading, error } = blogState;

  // error ke baad dobara apne aap call na ho — warna infinite loop banta hai
  if (loaded || loading || error) {
    return;
  }

  if (fetchBlogPromise) {
    return fetchBlogPromise;
  }

  fetchBlogPromise = (async () => {
    try {
      dispatch(setLoading(true));
      dispatch(setError(null));

      const data = await getBlog();

      dispatch(setBlog(data));
      dispatch(setLoaded(true));

      return data;
    } catch (err) {
      console.error("getAllBlogs:", err);

      dispatch(
        setError(
          err?.response?.data?.message ||
            err?.message ||
            "Failed to fetch blogs"
        )
      );

      return null;
    } finally {
      dispatch(setLoading(false));
      fetchBlogPromise = null;
    }
  })();

  return fetchBlogPromise;
};