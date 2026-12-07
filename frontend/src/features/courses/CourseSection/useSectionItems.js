import axios from 'axios';
import { useEffect, useState } from 'react';

const ITEMS_API = 'http://localhost:8080/api/viewChapters/sectionItems';

const useSectionItems = (courseId, sectionId) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError('');

        const { data } = await axios.post(ITEMS_API, {
          courseId: Number(courseId),
          sectionId: Number(sectionId),
        });

        setItems(Array.isArray(data) ? data : data?.items || []);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load lessons.');
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [courseId, sectionId]);

  return { items, loading, error };
};

export default useSectionItems;