import React from 'react';
import VideoPlayer from './VideoPlayer';

const LessonCard = ({ item, number }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <div className="flex items-start gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
        {number}
      </span>

      <div className="min-w-0 flex-1">
        <h2 className="font-semibold text-slate-800">{item.title}</h2>

        {item.description && (
          <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
        )}

        <VideoPlayer url={item.vidLink} title={item.title} />
      </div>
    </div>
  </div>
);

export default LessonCard;