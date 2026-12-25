import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CourseCard from '.././features/courses/CourseCard';
import useBasePath from '../hooks/useBasePath'

const API = 'http://localhost:8080/api/courses/viewAllCourses';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  const base = useBasePath();
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError('');
        const res = await axios.get(API, { signal: controller.signal });
        setCourses(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.message || 'Something went wrong');
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchCourses();
    return () => controller.abort();
  }, [reload]);

  // Matches any text field of a course (title, description, etc.)
  const query = search.trim().toLowerCase();
  const filtered = courses.filter((course) =>
    !query ||
    Object.values(course).some(
      (value) => typeof value === 'string' && value.toLowerCase().includes(query)
    )
  );

  const renderContent = () => {
    if (loading) {
      return <p className="py-20 text-center text-slate-500">Loading courses…</p>;
    }

    if (error) {
      return (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-700">Couldn’t load courses</p>
          <p className="mt-1 text-sm text-red-600">{error}</p>
          <button
            onClick={() => setReload((n) => n + 1)}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      );
    }

    if (filtered.length === 0) {
      return (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <h2 className="text-xl font-semibold text-slate-700">
            {query ? 'No matching courses' : 'No courses available'}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {query ? 'Try a different search word.' : 'New courses will appear here.'}
          </p>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((course) => (
          <CourseCard
            key={course.id}
            e={course}
            onClick={() => navigate(`${base}/viewCourse/${course.id}`)}
          />
          
        ))}
      </div>
    );
  };

  return (
    <div className="h-[calc(100vh-80px)] overflow-y-auto bg-slate-50">
      {/* Hero */}
      <header className="bg-slate-900 px-6 py-12 md:px-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">
          Courses at Code Returners
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          Get back into coding. Pick a course and continue your learning journey.
        </p>
        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search courses"
          aria-label="Search courses"
          className="mt-6 w-full max-w-md rounded-lg bg-white px-4 py-3 text-slate-800 outline-none focus:ring-4 focus:ring-indigo-400"
        />
      </header>

      <main className="p-6 md:p-8">{renderContent()}</main>
    </div>
  );
};

export default Courses;