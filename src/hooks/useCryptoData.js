import { useState, useEffect } from 'react';
import mockCoins from '../data/mockData';

export default function useCryptoData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const fetchData = async () => {
      try {
        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 1200));

        if (Math.random() < 0.1) {
          throw new Error('Network error: failed to fetch market data');
        }

        if (!cancelled) {
          setData(mockCoins);
          setLoading(false);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
