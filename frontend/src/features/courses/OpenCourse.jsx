import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import useBasePath from '../../hooks/useBasePath';

const COURSE_API = 'http://localhost:8080/api/courses/viewCourse';
const CHAPTER_API = 'http://localhost:8080/api/viewChapters';

const OpenCourse = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const base = useBasePath();

  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const [courseResp, chapterResp] = await Promise.all([
          axios.get(`${COURSE_API}/${courseId}`),
          axios.get(`${CHAPTER_API}/${courseId}`),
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

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg text-slate-500">Loading course...</p>
      </div>
    );
  }

  if (error || !course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3">
        <p className="text-slate-500">{error || 'Course does not exist.'}</p>
        <button
          onClick={() => navigate(-1)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white"
        >
          Go back
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto max-w-3xl">
        {/* Course details */}
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
          <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
          <p className="mt-3 leading-7 text-slate-600">{course.description}</p>

          <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
            <span>Level: <b className="text-slate-800">{course.level || 'All levels'}</b></span>
            <span>Chapters: <b className="text-slate-800">{chapters.length}</b></span>
          </div>
        </div>

        {/* Chapters list */}
        <h2 className="mb-3 mt-8 text-xl font-bold text-slate-800">Chapters</h2>

        {chapters.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            This course has no chapters yet.
          </p>
        ) : (
          <div className="space-y-3">
            {chapters.map((chapter, index) => (
              <Link
                key={chapter.id}
                to={`${base}/openCourse/${courseId}/courseSection/${chapter.id}`}
                className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4 transition hover:border-blue-300 hover:bg-blue-50"
              >
                <span className="flex items-center gap-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-slate-800">{chapter.title}</span>
                </span>
                <span className="text-slate-400">›</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OpenCourse;