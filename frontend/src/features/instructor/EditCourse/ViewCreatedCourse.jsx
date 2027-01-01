import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AddChapterForm from './AddChapterForm';
import ChapterAccordion from './ChapterAccordion';
import CourseInfoCard from './CourseInfoCard';

const API = 'http://localhost:8080/api/instructor';

const ViewCreatedCourse = () => {
  const { courseId } = useParams();

  const [course, setCourse] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showChapterForm, setShowChapterForm] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError('');

        const [courseResp, chapterResp] = await Promise.all([
          axios.get(`${API}/course/viewCourse/${courseId}`),
          axios.get(`${API}/chapter/viewChapters/${courseId}`),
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

  // Reload the chapter list from the server (after add / edit / delete)
  const refreshChapters = async () => {
    try {
      const resp = await axios.get(`${API}/viewChapters/${courseId}`);
      setChapters(resp.data);
    } catch (err) {
      console.error('Unable to refresh chapters', err);
    }
  };

  const handleChapterAdded = async () => {
    setShowChapterForm(false);
    await refreshChapters();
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
        <CourseInfoCard course={course} chapterCount={chapters.length} />

        <div className="mb-3 mt-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-800">Chapters</h2>
          {!showChapterForm && (
            <button
              onClick={() => setShowChapterForm(true)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              + Add Chapter
            </button>
          )}
        </div>

        {showChapterForm && (
          <AddChapterForm
            courseId={courseId}
            onAdded={handleChapterAdded}
            onCancel={() => setShowChapterForm(false)}
          />
        )}

        {chapters.length === 0 ? (
          <p className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-slate-500">
            No chapters added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {chapters.map((chapter, index) => (
              <ChapterAccordion
                key={chapter.id}
                courseId={courseId}
                chapter={chapter}
                index={index}
                onChanged={refreshChapters}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewCreatedCourse;