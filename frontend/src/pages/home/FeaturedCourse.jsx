import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CourseCard from '../../features/courses/CourseCard';
import { useNavigate } from 'react-router-dom';

const COURSEAPI = 'http://localhost:8080/api/courses/viewAllCourses';
const COURSEBYID = 'http://localhost:8080/api/courses/findByCategoryId';
const CATEGORIEAPI = 'http://localhost:8080/api/category/viewAllCategories';

// activeCategory, search and their setters live in Home.jsx,
// so the category cards and the search box can control this section too
const FeaturedCourse = () => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState(0);
  const navigate = useNavigate();

  const showCourse =(courseId)=>{
    navigate(`/student/viewCourse/${courseId}`);
  }

  // 1. Load all categories once (for the filter buttons)
  useEffect(() => {
    axios
      .get(CATEGORIEAPI)
      .then((resp) => setCategories(resp.data))
      .catch((err) => console.error('Could not load categories', err));
  }, []);

  // 2. Load courses every time the selected category changes
  useEffect(() => {
    let ignore = false; // true when the user already picked another category

    const url =
      activeCategory === 0
        ? COURSEAPI
        : `${COURSEBYID}/${activeCategory}`; // activeCategory is the category id

    setLoading(true);
    setError('');

    axios
      .get(url)
      .then((resp) => {
        if (!ignore) setCourses(resp.data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message || 'Something went wrong');
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [activeCategory]);

  // The course bean stores the category as category_id
  const getCategoryName = (categoryId) =>
    categories.find((category) => category.id === categoryId)?.name ?? '';

  // The backend already filtered by category; this only applies the search box
  // const searchText = search.toLowerCase();
  // const filteredCourses = courses.filter(
  //   (course) =>
  //     (course.title ?? '').toLowerCase().includes(searchText) ||
  //     getCategoryName(course.category_id).toLowerCase().includes(searchText)
  // );

  const viewAll = () => {
    setActiveCategory(0);
    // setSearch('');
  };

  const renderCourses = () => {
    if (loading) {
      return <p className="py-16 text-center text-slate-500">Loading courses...</p>;
    }

    if (error) {
      return <p className="py-16 text-center text-red-600">{error}</p>;
    }

    if (courses.length === 0) {
      return (
        <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
          <div className="text-4xl">🔍</div>
          <h3 className="mt-4 text-xl font-bold text-slate-800">
            Course not available
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Try searching for another course or category.
          </p>
          <button onClick={viewAll} className="mt-5 font-semibold text-blue-600">
            Clear Filters
          </button>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            e={course}
            onClick={ () => showCourse(course.id)}
          />
        ))}
      </div>
    );
  };

  // The <section id="featured-courses"> wrapper is already in Home.jsx
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-10">

      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Build Your Skills
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B4D] md:text-4xl">
            Featured Courses
          </h2>
          <p className="mt-3 text-slate-500">
            Discover courses designed to help you grow.
          </p>
        </div>

        <button onClick={viewAll} className="text-sm font-semibold text-blue-600 hover:text-blue-800">
          View All Courses →
        </button>
      </div>

{/* Category Filters */}
<div className="mb-8 relative group">

  {/* Left Arrow */}
  <button
    onClick={() => {
      document.getElementById('category-scroll').scrollBy({
        left: -250,
        behavior: 'smooth',
      });
    }}
    className="absolute left-0 top-1/2 -translate-y-1/2 z-10
    bg-white shadow-md border border-slate-200 rounded-full
    w-9 h-9 flex items-center justify-center
    text-slate-600 hover:text-blue-600 hover:border-blue-300"
  >
    &#10094;
  </button>

  {/* Categories */}
  <div
    id="category-scroll"
    className="flex gap-3 overflow-x-auto whitespace-nowrap
    px-12 pb-2 scroll-smooth
    [&::-webkit-scrollbar]:h-1
    [&::-webkit-scrollbar-track]:bg-slate-100
    [&::-webkit-scrollbar-thumb]:bg-slate-300
    [&::-webkit-scrollbar-thumb]:rounded-full
    hover:[&::-webkit-scrollbar-thumb]:bg-blue-400"
  >
    {[{ id: 0, name: 'All' }, ...categories].map((category) => (
      <button
        key={category.id}
        onClick={() => setActiveCategory(category.id)}
        className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
          activeCategory === category.id
            ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
            : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'
        }`}
      >
        {category.name}
      </button>
    ))}
  </div>

  {/* Right Arrow */}
  <button
    onClick={() => {
      document.getElementById('category-scroll').scrollBy({
        left: 250,
        behavior: 'smooth',
      });
    }}
    className="absolute right-0 top-1/2 -translate-y-1/2 z-10
    bg-white shadow-md border border-slate-200 rounded-full
    w-9 h-9 flex items-center justify-center
    text-slate-600 hover:text-blue-600 hover:border-blue-300"
  >
    &#10095;
  </button>

</div>


      {/* Course Cards */}
      {renderCourses()}

    </div>
  );
};

export default FeaturedCourse;