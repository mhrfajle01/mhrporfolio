import { useEffect, useState, useCallback } from 'react';
import { getAllDocs, getPublishedDocs } from '../services/firebase/firestoreService';

export function useCollection(collectionName, { publishedOnly = false, sortField = 'createdAt', sortDir = 'desc' } = {}) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let items;
      if (publishedOnly) {
        try {
          items = await getPublishedDocs(collectionName, sortField, sortDir);
        } catch {
          const all = await getAllDocs(collectionName, sortField, sortDir);
          items = all.filter((item) => item.published === true);
        }
      } else {
        items = await getAllDocs(collectionName, sortField, sortDir);
      }
      setData(items);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [collectionName, publishedOnly, sortField, sortDir]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
