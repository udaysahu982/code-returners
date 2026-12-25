import React, { useEffect, useState } from 'react';
import axios from 'axios';

const CATEGORIEAPI = 'http://localhost:8080/api/category/viewAllCategories';

// How many category cards to show before "Show all"
const VISIBLE_COUNT = 6;

// Icon and colour for each category (Tailwind needs the class names in the code)
const styles = {
  'Programming': { icon: '⌘', color: 'bg-blue-50 text-blue-700' },
  'Web Development': { icon: '</>', color: 'bg-indigo-50 text-indigo-700' },
  'Database': { icon: '▤', color: 'bg-emerald-50 text-emerald-700' },
  'Computer Science': { icon: '◈', color: 'bg-orange-50 text-orange-700' },
};
const defaultStyle = { icon: '✦', color: 'bg-blue-50 text-blue-700' };

// One category card
const CategoryCard = ({ category, onSelect }) => {
  const { icon, color } = styles[category.name] || defaultStyle;

  return (
    <button
      onClick={() => onSelect(category.id)}
      className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
    >

      <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold ${color}`}>
        {icon}
      </div>

      <h3 className="mt-6 text-lg font-bold text-slate-800 transition group-hover:text-blue-600">
        {category.name}
      </h3>

      {/* Blank for now: the Category bean only has id and name */}
      <p className="mt-2 text-sm text-slate-500">
        {category.courses}
      </p>

      <div className="mt-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-blue-600">
          Explore →
        </span>
        <span className="text-xl text-slate-300 transition group-hover:translate-x-1 group-hover:text-blue-600">
          →
        </span>
      </div>

    </button>
  );
};

// setActiveCategory comes from Home.jsx
const CategoryFilter = ({ setActiveCategory }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isOpen, setIsOpen] = useState(false); // false = only the first 6 are shown

  useEffect(() => {
    axios
      .get(CATEGORIEAPI)
      .then((resp) => setCategories(resp.data))
      .catch((err) => setError(err.message || 'Something went wrong'))
      .finally(() => setLoading(false));
  }, []);

  // Select the category, then scroll down to the courses
  const selectCategory = (categoryId) => {
    setActiveCategory(categoryId);
    document.getElementById('featured-courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (loading) {
    return <p className="py-10 text-center text-slate-500">Loading categories...</p>;
  }

  if (error) {
    return <p className="py-10 text-center text-red-600">{error}</p>;
  }

  const visibleCategories = isOpen ? categories : categories.slice(0, VISIBLE_COUNT);

  return (
    <div>

      <div id="category-list" className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCategories.map((category) => (
          <CategoryCard key={category.id} category={category} onSelect={selectCategory} />
        ))}
      </div>

      {categories.length > VISIBLE_COUNT && (
        <div className="mt-8 text-center">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="category-list"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full border border-slate-200 bg-white px-6 py-2.5 text-sm font-semibold text-blue-600 transition hover:border-blue-300"
          >
            {isOpen ? 'Show less ▲' : `Show all ${categories.length} categories ▼`}
          </button>
        </div>
      )}

    </div>
  );
};

export default CategoryFilter;
