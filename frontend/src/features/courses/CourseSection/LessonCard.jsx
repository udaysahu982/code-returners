import React, { useState } from 'react';
import VideoPlayer from './VideoPlayer';
import PdfViewer from './PdfViewer';

const Badge = ({ children, className }) => (
  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${className}`}>{children}</span>
);

// One lesson = one dropdown. It keeps its own open/closed state,
// so CourseSection does not need to know anything about it.
const LessonCard = ({ item, number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `lesson-panel-${item.id ?? number}`;
  const hasContent = item.description || item.vidLink || item.ytVidLink || item.pdfLink;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      {/* Header: click to open / close this lesson */}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
          {number}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-semibold text-slate-800">{item.title}</h2>

          {/* What is inside this lesson */}
          <div className="mt-1 flex flex-wrap gap-2">
            {item.vidLink && <Badge className="bg-blue-50 text-blue-700">Video</Badge>}
            {item.ytVidLink && <Badge className="bg-rose-50 text-rose-700">YouTube</Badge>}
            {item.pdfLink && <Badge className="bg-amber-50 text-amber-700">PDF</Badge>}
          </div>
        </div>

        <svg
          className={`h-5 w-5 shrink-0 text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Body: only rendered while open, so the video stops and the PDF unloads when closed */}
      {isOpen && (
        <div id={panelId} className="border-t border-slate-100 px-5 pb-5 pt-4">
          {item.description && (
            <p className="whitespace-pre-line text-sm leading-6 text-slate-600">{item.description}</p>
          )}

          <VideoPlayer
            url={item.vidLink}
            ytUrl={item.ytVidLink}
            title={item.title}
            label={item.ytVidLink ? 'Lesson video' : undefined}
            ytLabel={item.vidLink ? 'YouTube video' : undefined}
          />

          <PdfViewer url={item.pdfLink} title={item.title} label="Course material (PDF)" />

          {!hasContent && (
            <p className="text-sm text-slate-500">The instructor has not added any content yet.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default LessonCard;
