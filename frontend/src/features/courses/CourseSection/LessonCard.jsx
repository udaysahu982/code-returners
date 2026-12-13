import React from 'react';
import VideoPlayer from './VideoPlayer';
import PdfViewer from './PdfViewer';

const LessonCard = ({ item, number }) => (
  <div className="rounded-xl border border-slate-200 bg-white p-5">
    <div className="flex items-start gap-4">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
        {number}
      </span>

      <div className="min-w-0 flex-1">
        <h2 className="font-semibold text-slate-800">{item.title}</h2>

        {item.description && (
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
            {item.description}
          </p>
        )}

        {/* Uploaded video (Cloudinary) and/or YouTube video */}
        <VideoPlayer
          url={item.vidLink}
          ytUrl={item.ytVidLink}
          title={item.title}
          label={item.ytVidLink ? 'Lesson video' : undefined}
          ytLabel={item.vidLink ? 'YouTube video' : undefined}
        />

        {/* PDF notes / material, readable right here */}
        <PdfViewer url={item.pdfLink} title={item.title} label="Course material (PDF)" />
      </div>
    </div>
  </div>
);

export default LessonCard;