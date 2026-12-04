
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import CourseCard from '../courses/CourseCard';
import { useNavigate } from 'react-router-dom';
import useBasePath from '../../hooks/useBasePath';

const MY_COURSES_API = 'http://localhost:8080/api/courses/viewEnrolledCourses';

const Mycourses = () => {

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const base = useBasePath();
  const navigate = useNavigate();

  const userId = 1;

  const viewCourse = (courseId) => {
    navigate(`${base}/viewCourse/${courseId}`);
  };

  useEffect(() => {

    const fetchData = async () => {
      try {
        setLoading(true);

        const courseResp = await axios.post(MY_COURSES_API, {userId });

        setData(courseResp.data);
        
      } catch (err) {
        setError(err.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchData();

  }, []);

  // Loading
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-slate-600">
          Loading your courses...
        </p>
      </div>
    );
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-semibold text-red-500">
          {error}
        </p>
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-80px)] overflow-y-auto  bg-slate-50 p-6 md:p-8">

      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          My Courses
        </h1>

        <p className="mt-2 text-slate-500">
          Continue learning and track your progress.
        </p>
      </div>

      {/* Course Cards */}
      {data.length === 0 ? (

        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white">

          <div className="mb-3 text-5xl">📚</div>

          <h2 className="text-xl font-semibold text-slate-700">
            No Enrolled Courses
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Explore courses and start learning.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {data.map((e) => (

            <CourseCard
              key={e.id}
              e={e}
              onClick={() => viewCourse(e.id)}
            />

          ))}

        </div>

      )}

    </div>
  );
};

export default Mycourses;
