import React from 'react';

const SectionItemCard = ({ item }) => (
  <div className="rounded-lg border border-slate-200 bg-white p-4">
    <p className="font-medium text-slate-800">{item.title}</p>

    {item.description && (
      <p className="mt-1 text-sm text-slate-600">{item.description}</p>
    )}

    {item.vidLink && (
      <a
        href={item.vidLink}
        target="_blank"
        rel="noreferrer"
        className="mt-2 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
      >
        ▶ Watch video
      </a>
    )}
  </div>
);

export default SectionItemCard;