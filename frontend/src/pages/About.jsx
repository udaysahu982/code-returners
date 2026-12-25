import React from 'react';
import { Link } from 'react-router-dom';
import useBasePath from '../hooks/useBasePath';

const offerings = [
  {
    title: 'Structured courses',
    text: 'Follow a clear path instead of guessing what to learn next.',
  },
  {
    title: 'Practical learning',
    text: 'Build skills by writing code and applying what you study.',
  },
  {
    title: 'Learn at your pace',
    text: 'Fit your studies around work, family and everything else.',
  },
];

const About = () => {
  const base = useBasePath();

  return (
    <div className="h-[calc(100vh-80px)] overflow-y-auto bg-slate-50">
      <header className="bg-slate-900 px-6 py-12 md:px-8">
        <h1 className="text-3xl font-bold text-white md:text-4xl">
          About Code Returners
        </h1>
        <p className="mt-3 max-w-xl text-slate-300">
          A place to get back into coding, whether you paused for a few months
          or many years.
        </p>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-10 md:px-8">
        <section>
          <h2 className="text-2xl font-bold text-slate-800">Our mission</h2>
          <p className="mt-3 leading-7 text-slate-600">
            A career break shouldn’t end a career in tech. Code Returners helps
            learners refresh their fundamentals, pick up current tools and
            regain the confidence to build again.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-bold text-slate-800">What we offer</h2>
          <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {offerings.map((item) => (
              <div key={item.title} className="py-4 md:flex md:gap-6">
                <dt className="font-semibold text-slate-800 md:w-48 md:shrink-0">
                  {item.title}
                </dt>
                <dd className="text-slate-600">{item.text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Link
          to={`/courses`}
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-700"
        >
          Browse courses
        </Link>
      </main>
    </div>
  );
};

export default About;