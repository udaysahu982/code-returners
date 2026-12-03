import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useBasePath from '../../hooks/useBasePath';

const ITEMS_API = 'http://localhost:8080/api/viewChapters/sectionItems';

const CourseSection = () => {
  const { courseId, sectionId } = useParams();
  const navigate = useNavigate();
  const base = useBasePath();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const payLoad = {
    courseId : Number(courseId),
    sectionId : Number(sectionId)
  }

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);
        setError('');
        const resp = await axios.post(ITEMS_API, payLoad);
        setItems(resp.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load lessons.');
      } finally {
        setLoading(false);
      }
    };

    fetchItems();
  }, [sectionId]);

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto max-w-3xl">
        {/* Back to chapters */}
        <button
          onClick={() => navigate(`${base}/openCourse/${courseId}`)}
          className="mb-6 text-sm font-medium text-blue-600 transition hover:text-blue-700"
        >
          ← Back to chapters
        </button>

        <h1 className="mb-4 text-2xl font-bold text-slate-900">Lessons</h1>

        {loading && <p className="text-slate-500">Loading lessons...</p>}

        {error && (
          <p className="rounded-xl bg-red-50 p-4 text-red-600">{error}</p>
        )}

        {!loading && !error && items.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            This chapter has no lessons yet.
          </p>
        )}

        <div className="space-y-4">
          {items.map((item, index) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
                  {index + 1}
                </span>

                <div className="flex-1">
                  <h2 className="font-semibold text-slate-800">{item.title}</h2>

                  {item.description && (
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  )}

                  {item.vidLink && (
                    <a
                      href={item.vidLink}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                    >
                      ▶ Watch video
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseSection;