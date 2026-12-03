import axios from 'axios';
import React, { useEffect, useState } from 'react';
import CourseCard from '../courses/CourseCard'; // adjust path / name to your card component

const MY_COURSES_API = 'http://localhost:8080/api/courses/viewEnrolledCourses';

const Mycourses = () => {
  const userId = 1; // TODO: take from auth

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        setError('');
        const resp = await axios.post(MY_COURSES_API, { userId });
        setCourses(resp.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your courses.');
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [userId]);

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto max-w-7xl">
        <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
        <p className="mb-6 mt-1 text-sm text-slate-500">
          {courses.length} enrolled course{courses.length === 1 ? '' : 's'}
        </p>

        {loading && <p className="text-slate-500">Loading your courses...</p>}

        {error && <p className="rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}

        {!loading && !error && courses.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
            You have not enrolled in any course yet.
          </p>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} onClick={ () => viewCourse(e.id)} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Mycourses;