import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import useBasePath from '../../hooks/useBasePath';
import LessonCard from './CourseSection/LessonCard';
import useSectionItems from './CourseSection/useSectionItems';

const CourseSection = () => {
  const { courseId, sectionId } = useParams();
  const navigate = useNavigate();
  const base = useBasePath();
  const { items, loading, error } = useSectionItems(courseId, sectionId);

  return (
    <div className="h-screen overflow-y-auto bg-slate-50 px-4 py-8 md:px-10">
      <div className="mx-auto max-w-4xl">
        <button
          onClick={() => navigate(`${base}/openCourse/${courseId}`)}
          className="mb-6 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          ← Back to chapters
        </button>

        <h1 className="mb-4 text-2xl font-bold text-slate-900">Lessons</h1>

        {loading && <p className="text-slate-500">Loading lessons...</p>}

        {error && <p className="rounded-xl bg-red-50 p-4 text-red-600">{error}</p>}

        {!loading && !error && items.length === 0 && (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            This chapter has no lessons yet.
          </p>
        )}

        <div className="space-y-6">
          {items.map((item, index) => (
            <LessonCard key={item.id ?? index} item={item} number={index + 1} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseSection;