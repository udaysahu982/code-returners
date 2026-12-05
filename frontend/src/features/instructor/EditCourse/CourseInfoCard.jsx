import React from 'react';

const CourseInfoCard = ({ course, chapterCount }) => (
  <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
    <h1 className="text-3xl font-bold text-slate-900">{course.title}</h1>
    <p className="mt-3 leading-7 text-slate-600">{course.description}</p>

    <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm text-slate-600">
      <span>Level: <b className="text-slate-800">{course.level || 'All levels'}</b></span>
      <span>Price: <b className="text-slate-800">₹{course.price}</b></span>
      <span>Chapters: <b className="text-slate-800">{chapterCount}</b></span>
    </div>
  </div>
);

export default CourseInfoCard;