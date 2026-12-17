import { useEffect, useState } from 'react';
import axios from 'axios';

// Custom hook: fetches a URL and tracks loading and error states.
export default function useApiData(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(Boolean(url));
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!url) {
      setLoading(false);
      return;
    }

    // Stops an old request from updating a screen that has moved on.
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get(url, { signal: controller.signal, timeout: 10000 });
        setData(response.data);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError('Could not load data. Check your internet connection.');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [url, attempt]);

  const retry = () => setAttempt((n) => n + 1);

  return { data, loading, error, retry };
}
