
import React, { useState } from 'react';

const courses = [
  {
    id: 1,
    title: 'Complete Java Programming',
    category: 'Programming',
    level: 'Beginner to Advanced',
    lessons: '45 Lessons',
    duration: '12 Hours',
    price: '₹1,499',
    rating: '4.8',
    students: '1.2k',
    instructor: 'Expert Instructor',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700',
    color: 'bg-orange-50',
  },
  {
    id: 2,
    title: 'Full Stack Web Development',
    category: 'Web Development',
    level: 'Intermediate',
    lessons: '60 Lessons',
    duration: '18 Hours',
    price: '₹1,999',
    rating: '4.9',
    students: '2.4k',
    instructor: 'Expert Instructor',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700',
    color: 'bg-blue-50',
  },
  {
    id: 3,
    title: 'React JS Masterclass',
    category: 'Web Development',
    level: 'Beginner',
    lessons: '35 Lessons',
    duration: '10 Hours',
    price: '₹999',
    rating: '4.7',
    students: '980',
    instructor: 'Expert Instructor',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=700',
    color: 'bg-cyan-50',
  },
  {
    id: 4,
    title: 'SQL & Database Management',
    category: 'Database',
    level: 'Beginner',
    lessons: '30 Lessons',
    duration: '8 Hours',
    price: '₹799',
    rating: '4.8',
    students: '750',
    instructor: 'Expert Instructor',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=700',
    color: 'bg-purple-50',
  },
];

const categories = [
  { name: 'Programming', icon: '⌘', courses: 'Java, Python, C++', color: 'bg-blue-50 text-blue-700' },
  { name: 'Web Development', icon: '</>', courses: 'React, HTML, CSS', color: 'bg-indigo-50 text-indigo-700' },
  { name: 'Database', icon: '▤', courses: 'SQL, MySQL', color: 'bg-emerald-50 text-emerald-700' },
  { name: 'Computer Science', icon: '◈', courses: 'DSA, Algorithms', color: 'bg-orange-50 text-orange-700' },
];

const COURSEAPI = "http://localhost:8080/api/courses/viewAllCourses";
const CATEGORIEAPI = "";

const Home = () => {

  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(search.toLowerCase()) ||
      course.category.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === 'All' || course.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="w-full overflow-hidden bg-white text-slate-900">

      {/* ================= HERO SECTION ================= */}

      <section className="relative bg-[#F4F7FC]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-10 lg:grid-cols-2 lg:py-24">

          {/* Hero Content */}

          <div className="relative z-10">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-green-500"></span>
              Your learning journey starts here
            </div>

            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#172B4D] sm:text-5xl lg:text-6xl">
              Learn Today.
              <span className="block text-blue-600">
                Lead Tomorrow.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 md:text-lg">
              Build in-demand skills with expert-led courses.
              Learn at your own pace, gain practical knowledge
              and take the next step towards your career.
            </p>

            {/* Search */}

            <div className="mt-9 flex max-w-xl items-center rounded-xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-200/60">

              <span className="pl-3 text-xl text-slate-400">
                ⌕
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="What do you want to learn?"
                className="w-full min-w-0 border-none bg-transparent px-3 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400"
              />

              <button
                onClick={() => document.getElementById('featured-courses')?.scrollIntoView({ behavior: 'smooth' })}
                className="shrink-0 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Search
              </button>

            </div>

            {/* Hero Buttons */}

            <div className="mt-7 flex flex-wrap items-center gap-4">

              <a
                href="#featured-courses"
                className="rounded-lg bg-[#172B4D] px-7 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-1 hover:bg-slate-800"
              >
                Explore Courses →
              </a>

              <a
                href="#why-us"
                className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-600"
              >
                Discover More
              </a>

            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
              <span>✓ Learn at your own pace</span>
              <span>✓ Expert-led learning</span>
              <span>✓ Practical skills</span>
            </div>

          </div>

          {/* Hero Illustration */}

          <div className="relative mx-auto w-full max-w-xl">

            <div className="absolute -right-8 -top-8 h-52 w-52 rounded-full bg-blue-200/50 blur-3xl"></div>
            <div className="absolute -bottom-8 -left-8 h-52 w-52 rounded-full bg-indigo-200/50 blur-3xl"></div>

            <div className="relative rounded-3xl border border-white bg-white p-3 shadow-2xl shadow-blue-900/10 sm:p-5">

              <div className="flex items-center justify-between px-2 py-3">
                <div>
                  <p className="text-xs font-medium text-slate-400">YOUR LEARNING SPACE</p>
                  <h3 className="mt-1 text-lg font-bold text-[#172B4D]">
                    Start Learning
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-xl text-blue-600">
                  ✦
                </div>
              </div>

              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
                alt="Students learning together"
                className="h-64 w-full rounded-2xl object-cover sm:h-72"
              />

              <div className="grid grid-cols-2 gap-3 py-4">

                <div className="rounded-xl bg-blue-50 p-4">
                  <div className="text-2xl">📚</div>
                  <h4 className="mt-2 text-sm font-bold text-slate-800">
                    Quality Courses
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Structured learning paths
                  </p>
                </div>

                <div className="rounded-xl bg-indigo-50 p-4">
                  <div className="text-2xl">🎯</div>
                  <h4 className="mt-2 text-sm font-bold text-slate-800">
                    Career Focused
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Skills that matter
                  </p>
                </div>

              </div>

            </div>

            {/* Floating Badge */}

            {/* <div className="absolute -left-5 top-1/3 hidden rounded-xl border border-slate-100 bg-white p-4 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50 text-xl">
                  ✓
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Learn & Grow
                  </p>
                  <p className="text-xs text-slate-500">
                    One step at a time
                  </p>
                </div>
              </div>
            </div> */}

          </div>

        </div>
      </section>


      {/* ================= LEARNING HIGHLIGHTS ================= */}

      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-10 md:grid-cols-4 md:px-10">

          {[
            { icon: '📖', title: 'Structured Learning', desc: 'Well-organized courses' },
            { icon: '🎓', title: 'Expert Instructors', desc: 'Learn from experienced educators' },
            { icon: '💻', title: 'Practical Skills', desc: 'Focus on real-world knowledge' },
            { icon: '🚀', title: 'Learn Anywhere', desc: 'Your pace, your schedule' },
          ].map((item, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-2xl">
                {item.icon}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-800">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>


      {/* ================= CATEGORIES SECTION ================= */}

      <section className="mx-auto max-w-7xl px-5 py-20 md:px-10">

        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Explore Learning
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#172B4D] md:text-4xl">
              Explore Top Categories
            </h2>

            <p className="mt-3 text-slate-500">
              Find the right learning path for your goals.
            </p>
          </div>

          <a
            href="#featured-courses"
            className="text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Explore all courses →
          </a>

        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => {
                setActiveCategory(category.name);
                document.getElementById('featured-courses')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group rounded-2xl border border-slate-200 bg-white p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-900/5"
            >

              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-xl font-bold ${category.color}`}>
                {category.icon}
              </div>

              <h3 className="mt-6 text-lg font-bold text-slate-800 transition group-hover:text-blue-600">
                {category.name}
              </h3>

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
          ))}

        </div>
      </section>


      {/* ================= FEATURED COURSES ================= */}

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

            <button
              onClick={() => {
                setActiveCategory('All');
                setSearch('');
              }}
              className="text-sm font-semibold text-blue-600 hover:text-blue-800"
            >
              View All Courses →
            </button>

          </div>

          {/* Category Filters */}

          <div className="mb-8 flex flex-wrap gap-3">

            {['All', 'Programming', 'Web Development', 'Database'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                  activeCategory === category
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                    : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* Course Cards */}

          {filteredCourses.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

              {filteredCourses.map((course) => (

                <div
                  key={course.id}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10"
                >

                  <div className="relative overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="h-48 w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 shadow-sm">
                      {course.category}
                    </span>

                  </div>

                  <div className="p-5">

                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>{course.level}</span>
                      <span className="font-semibold text-amber-500">
                        ★ {course.rating}
                      </span>
                    </div>

                    <h3 className="mt-3 min-h-12 text-lg font-bold leading-6 text-slate-800 transition group-hover:text-blue-600">
                      {course.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-500">
                      By {course.instructor}
                    </p>

                    <div className="mt-5 flex items-center gap-4 border-b border-slate-100 pb-4 text-xs text-slate-500">
                      <span>▤ {course.lessons}</span>
                      <span>◷ {course.duration}</span>
                    </div>

                    <div className="mt-4 flex items-center justify-between">

                      <div>
                        <p className="text-xs text-slate-400">Course Price</p>
                        <p className="mt-1 text-xl font-bold text-[#172B4D]">
                          {course.price}
                        </p>
                      </div>

                      <button
                        onClick={() => window.location.href = '/login'}
                        className="rounded-lg bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        Enroll →
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          ) : (

            <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center">
              <div className="text-4xl">🔍</div>
              <h3 className="mt-4 text-xl font-bold text-slate-800">
                No courses found
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Try searching for another course or category.
              </p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                }}
                className="mt-5 font-semibold text-blue-600"
              >
                Clear Filters
              </button>
            </div>

          )}

        </div>
      </section>


      {/* ================= WHY CHOOSE US ================= */}

      <section id="why-us" className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-2">

        <div className="relative">

          <div className="absolute -left-5 -top-5 h-40 w-40 rounded-full bg-blue-100 blur-3xl"></div>

          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000"
            alt="Students collaborating and learning"
            className="relative h-80 w-full rounded-3xl object-cover shadow-xl md:h-[420px]"
          />

          <div className="absolute -bottom-6 right-5 rounded-2xl bg-white p-5 shadow-xl sm:right-0">
            <p className="text-sm font-bold text-[#172B4D]">
              Learn. Practice. Grow.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Make every learning moment count.
            </p>
          </div>

        </div>

        <div className="pt-5 lg:pl-5">

          <p className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Why CodeReturners?
          </p>

          <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[#172B4D] md:text-4xl">
            Learning That Moves You Forward
          </h2>

          <p className="mt-5 leading-8 text-slate-500">
            We believe learning should be accessible, practical and
            focused on real growth. CodeReturners provides a learning
            environment where you can develop skills and work towards
            your professional goals.
          </p>

          <div className="mt-8 space-y-6">

            {[
              {
                icon: '01',
                title: 'Learn from Structured Courses',
                desc: 'Follow organized lessons and build your knowledge step by step.',
              },
              {
                icon: '02',
                title: 'Focus on Practical Knowledge',
                desc: 'Understand concepts and develop skills through focused learning.',
              },
              {
                icon: '03',
                title: 'Track Your Learning Journey',
                desc: 'Stay organized and monitor your progress as you learn.',
              },
              {
                icon: '04',
                title: 'Learn at Your Own Pace',
                desc: 'Access your learning material and study on your schedule.',
              },
            ].map((item) => (

              <div key={item.icon} className="flex gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">
                    {item.desc}
                  </p>
                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= FINAL CTA ================= */}

      <section className="px-5 pb-20 md:px-10">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#172B4D] px-6 py-16 text-center md:px-16 md:py-20">

          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl"></div>

          <div className="relative z-10">

            <span className="text-sm font-semibold uppercase tracking-widest text-blue-300">
              Start Your Journey
            </span>

            <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-bold leading-tight text-white md:text-5xl">
              Your Future Starts With What You Learn Today.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
              Explore new skills, discover your potential and take
              the next step in your learning journey with CodeReturners.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4">

              <a
                href="/signup"
                className="rounded-lg bg-white px-8 py-3.5 text-sm font-bold text-[#172B4D] transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Get Started →
              </a>

              <a
                href="#featured-courses"
                className="rounded-lg border border-white/30 px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Browse Courses
              </a>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;
