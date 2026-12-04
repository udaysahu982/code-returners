import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

const API = 'http://localhost:8080/api';

const ViewCreatedCourse = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [openId, setOpenId] = useState(null);          // currently opened chapter
  const [itemsBySection, setItemsBySection] = useState({}); // cache: { sectionId: [items] }
  const [itemsLoadingId, setItemsLoadingId] = useState(null);
  const [itemsError, setItemsError] = useState('');

  // 1) Course details + chapters
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const [courseResp, chapterResp] = await Promise.all([
          axios.get(`${API}/courses/viewCourse/${courseId}`),
          axios.get(`${API}/viewChapters/${courseId}`),
        ]);

        setCourse(courseResp.data);
        setChapters(chapterResp.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load the course.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [courseId]);

  // 2) Section items, fetched only when a chapter is opened
  const toggleChapter = async (sectionId) => {
    if (openId === sectionId) {
      setOpenId(null);
      return;
    }

    setOpenId(sectionId);
    setItemsError('');

    if (itemsBySection[sectionId]) return; // already loaded

    try {
      setItemsLoadingId(sectionId);
      const resp = await axios.post(`${API}/viewChapters/sectionItems`, {
        courseId,
        sectionId,
      });
      setItemsBySection((prev) => ({ ...prev, [sectionId]: resp.data }));
    } catch (err) {
      setItemsError(err.response?.data?.message || 'Unable to load chapter content.');
    } finally {
      setItemsLoadingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-slate-500">Loading course...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-slate-500">{error || 'Course does not exist.'}</p>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto max-w-4xl">
        {/* Course details */}
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
          <p className="mt-3 leading-7 text-slate-600">{course.description}</p>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
            <span>Level: <b className="text-slate-800">{course.level || 'All levels'}</b></span>
            <span>Price: <b className="text-slate-800">₹{course.price}</b></span>
            <span>Chapters: <b className="text-slate-800">{chapters.length}</b></span>
          </div>
        </div>

        {/* Chapters accordion */}
        <h2 className="mb-3 mt-8 text-xl font-bold text-slate-800">Chapters</h2>

        {chapters.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No chapters added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {chapters.map((chapter, index) => {
              const isOpen = openId === chapter.id;
              const items = itemsBySection[chapter.id];

              return (
                <div
                  key={chapter.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() => toggleChapter(chapter.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <span className="flex items-center gap-4">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
                        {index + 1}
                      </span>
                      <span className="font-semibold text-slate-800">{chapter.title}</span>
                    </span>
                    <span className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                      ▾
                    </span>
                  </button>

                  {isOpen && (
                    <div className="space-y-3 border-t border-slate-100 bg-slate-50/60 p-5">
                      {itemsLoadingId === chapter.id && (
                        <p className="text-sm text-slate-500">Loading content...</p>
                      )}

                      {itemsError && <p className="text-sm text-red-600">{itemsError}</p>}

                      {items && items.length === 0 && (
                        <p className="text-sm text-slate-500">This chapter has no content yet.</p>
                      )}

                      {items &&
                        items.map((item) => (
                          <div key={item.id} className="rounded-lg border border-slate-200 bg-white p-4">
                            <p className="font-medium text-slate-800">{item.title}</p>

                            {item.description && (
                              <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                            )}

                            {item.vidLink && (
                              <a
                                href={item.vidLink}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-2 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
                              >
                                ▶ Watch video
                              </a>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewCreatedCourse;