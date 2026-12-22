import React, { useEffect, useState } from 'react';
import axios from 'axios';
import CourseCard from '../../features/courses/CourseCard';

const COURSEAPI = 'http://localhost:8080/api/courses/viewAllCourses';
const CATEGORYBYID = 'http://localhost:8080/api/courses//findByCategoryId';
const CATEGORIEAPI = `http://localhost:8080/api/category/viewAllCategory`;

// Finds the category id whether your Course sends categoryId or a category object
const getCategoryId = (course) =>
  course.categoryId ?? 
  course.courseCategoryId ?? 
  course.category?.id ?? 
  course.category;

const FeaturedCourse = ({ 
  activeCategory, setActiveCategory, 
    search, setSearch 
  }) => {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [categoryId, setCategoryId] = useState();

  // Categories: load once
  useEffect(() => {
    axios
      .get(CATEGORIEAPI)
      .then((resp) => setCategories(resp.data))
      .catch((err) => setError(err.message || 'Something went wrong'));
  }, []);

  // Courses: query the backend every time the selected category changes
  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      setLoading(true);
      setError('');
      const url = activeCategory === 'All'
        ? COURSEAPI
        : `${CATEGORYBYID}/${categoryId}`;

      try {
        const resp = await axios.get(url, { signal: controller.signal });
        setCourses(resp.data);
        setLoading(false);
      } catch (err) {
        if (!axios.isCancel(err)) {
          setError(err.message || 'Something went wrong');
          setLoading(false);
        }
      }
    };

    fetchCourses();
    // cancel the old request if the user picks another category quickly
    return () => controller.abort();
  }, [activeCategory]);

  const getCategoryName = (id) =>
    categories.find((category) => String(category.id) === String(id))?.name ?? '';

  const term = search.toLowerCase();

  // The backend filters by category; this only applies the search box
  const filteredCourses = courses.filter((course) =>
    (course.title ?? '').toLowerCase().includes(term) ||
    getCategoryName(getCategoryId(course)).toLowerCase().includes(term)
  );

  const viewAll = () => {
    setActiveCategory('All');
    setSearch('');
  };

  const renderCourses = () => {
    if (loading) {
      return <p className="py-16 text-center text-slate-500">Loading courses...</p>;
    }

    if (error) {
      return <p className="py-16 text-center text-red-600">{error}</p>;
    }

    if (filteredCourses.length === 0) {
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
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={{
              ...course,
              category: getCategoryName(getCategoryId(course)),
              price: typeof course.price === 'number'
                ? `₹${course.price.toLocaleString('en-IN')}`
                : course.price,
            }}
          />
        ))}
      </div>
    );
  };

  return (
    <section id="featured-courses" className="bg-[#F7F9FC] py-20">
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
        <div className="mb-8 flex flex-wrap gap-3">
          {[{ id: 'All', name: 'All' }, ...categories].map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                String(activeCategory) === String(category.id)
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Course Cards */}
        {renderCourses()}

      </div>
    </section>
  );
};

export default FeaturedCourse;