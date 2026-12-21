import React, { useState } from 'react';
import { pdfDownloadUrl } from '../../instructor/EditCourse/media';

/**
 * Shows a PDF inside the page, with Show/Hide, Open in new tab and Download.
 * url : Cloudinary PDF link, or a local preview (blob:) link
 * Renders nothing if there is no url.
 */
const PdfViewer = ({ url, title = 'PDF', label, height = 500, defaultOpen = true }) => {
  const [open, setOpen] = useState(defaultOpen);
  if (!url) return null;

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-50 px-3 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">PDF</span>
          <span className="truncate text-sm text-slate-700">{label || 'Course material'}</span>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="font-medium text-slate-600 hover:underline"
          >
            {open ? 'Hide' : 'Show'}
          </button>
          <a href={url} target="_blank" rel="noreferrer" className="font-medium text-blue-600 hover:underline">
            Open in new tab
          </a>
          <a href={pdfDownloadUrl(url)} download className="font-medium text-blue-600 hover:underline">
            Download
          </a>
        </div>
      </div>

      {open && (
        <>
          <iframe
            key={url}
            src={url}
            title={`${title} (PDF)`}
            style={{ height }}
            className="w-full bg-white"
          />
          <p className="bg-slate-50 px-3 py-1 text-xs text-slate-500">
            PDF not showing? Use "Open in new tab".
          </p>
        </>
      )}
    </div>
  );
};

export default PdfViewer;