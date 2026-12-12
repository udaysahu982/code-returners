import React from 'react';
import VideoPlayer from './VideoPlayer';
import { pdfUrl } from '../../instructor/EditCourse/media';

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

        {/* PDF notes / material */}
        {item.hasFile && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="rounded bg-red-100 px-2 py-1 text-xs font-bold text-red-700">PDF</span>
              <span className="text-sm text-slate-700">Course material</span>
            </div>
            <div className="flex gap-2">
              <a
                href={pdfUrl(item.id)}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-blue-700"
              >
                View
              </a>
              <a
                href={pdfUrl(item.id, true)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-white"
              >
                Download
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
);

export default LessonCard;
