import { useEffect, useState } from 'react';

const messageFor = (status) => {
  if (status === 404) return 'Not found (404). Check the name and try again.';
  if (status === 403 || status === 429) return 'GitHub rate limit reached. Try again later.';
  return `Request failed (HTTP ${status}).`;
};

// Fetches JSON from a URL. Pass null to fetch nothing.
function useFetch(url) {
  const [result, setResult] = useState({ url: null, data: null, error: '' });

  useEffect(() => {
    if (!url) return undefined;
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error(messageFor(res.status));
        const data = await res.json();
        setResult({ url, data, error: '' });
      } catch (e) {
        if (e.name === 'AbortError') return;
        const error = e.name === 'TypeError' ? 'Network problem. Check your connection.' : e.message;
        setResult({ url, data: null, error });
      }
    };

    load();
    return () => controller.abort();
  }, [url]);

  // A result for an older URL counts as still loading.
  const current = result.url === url;
  return {
    data: current ? result.data : null,
    error: current ? result.error : '',
    loading: Boolean(url) && !current,
  };
}

export default useFetch;
