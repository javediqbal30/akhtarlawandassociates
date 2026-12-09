import { useEffect, useState } from "react";
import { sanityFetch } from "./sanity";

const cache = new Map();

// Small fetch hook with an in-memory cache, so going back to the blog
// list after reading a post is instant.
export default function useSanityQuery(query, params = {}) {
  const key = query + JSON.stringify(params);
  const [state, setState] = useState(() =>
    cache.has(key)
      ? { data: cache.get(key), loading: false, error: null }
      : { data: null, loading: true, error: null },
  );

  useEffect(() => {
    let active = true;
    if (cache.has(key)) {
      setState({ data: cache.get(key), loading: false, error: null });
    } else {
      setState({ data: null, loading: true, error: null });
    }
    sanityFetch(query, params)
      .then((data) => {
        cache.set(key, data);
        if (active) setState({ data, loading: false, error: null });
      })
      .catch((error) => {
        if (active && !cache.has(key)) setState({ data: null, loading: false, error });
      });
    return () => {
      active = false;
    };
  }, [key]);

  return state;
}
