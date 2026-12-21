import axios from 'axios';
import React, { useState } from 'react';
import VideoPlayer from '../../courses/CourseSection/VideoPlayer';
import PdfViewer from '../../courses/CourseSection/PdfViewer';
import useObjectUrl from './useObjectUrl';
import { API_BASE, getYouTubeEmbedUrl } from './media';

const MAX_VIDEO_MB = 500; // keep in sync with spring.servlet.multipart.max-file-size
const MAX_PDF_MB = 10; // Cloudinary free plan limit for non-video files

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500';
const fileClass =
  'mt-1 block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100';

const mb = (bytes) => (bytes / (1024 * 1024)).toFixed(1);

const AddSectionItemForm = ({ courseId, sectionId, onAdded, onCancel }) => {
  const [form, setForm] = useState({ title: '', description: '', ytVidLink: '' });
  const [video, setVideo] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [progress, setProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const videoPreview = useObjectUrl(video);
  const pdfPreview = useObjectUrl(pdf);
  const ytValid = !form.ytVidLink.trim() || !!getYouTubeEmbedUrl(form.ytVidLink);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const pickFile = (e, { prefix, maxMb, setter, kindLabel }) => {
    const file = e.target.files[0];
    setError('');
    if (!file) return setter(null);
    if (!file.type.startsWith(prefix)) {
      e.target.value = '';
      setter(null);
      return setError(`Choose a ${kindLabel} file.`);
    }
    if (file.size > maxMb * 1024 * 1024) {
      e.target.value = '';
      setter(null);
      return setError(`${kindLabel} is larger than ${maxMb} MB.`);
    }
    return setter(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ytValid) return setError('That does not look like a valid YouTube link.');
    try {
      setSaving(true);
      setError('');
      setProgress(0);

      // Files can't go in JSON, so everything is sent as multipart form data
      const data = new FormData();
      data.append('courseId', courseId);
      data.append('sectionId', sectionId);
      data.append('title', form.title.trim());
      data.append('description', form.description.trim());
      data.append('ytVidLink', form.ytVidLink.trim());
      if (video) data.append('video', video);
      if (pdf) data.append('pdf', pdf);

      // Don't set Content-Type yourself; the browser adds the multipart boundary
      const resp = await axios.post(`${API_BASE}/addSectionItem`, data, {
        onUploadProgress: (evt) => {
          if (evt.total) setProgress(Math.round((evt.loaded * 100) / evt.total));
        },
      });
      return onAdded(resp.data); // parent adds the new item to the chapter
    } catch (err) {
      return setError(err.response?.data?.message || 'Unable to add the section.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-blue-200 bg-white p-4"
    >
      <div>
        <label className="text-sm font-medium text-slate-700">Title</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Variables and data types"
          className={inputClass}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={3}
          className={inputClass}
        />
      </div>

      {/* Video file + live preview */}
      <div>
        <label className="text-sm font-medium text-slate-700">Video file (optional)</label>
        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            pickFile(e, { prefix: 'video/', maxMb: MAX_VIDEO_MB, setter: setVideo, kindLabel: 'video' })
          }
          className={fileClass}
        />
        {video && (
          <p className="mt-1 text-xs text-slate-500">
            {video.name} ({mb(video.size)} MB, {video.type || 'unknown type'})
          </p>
        )}
        <VideoPlayer url={videoPreview} title="Selected video" label="Preview of the selected video" />
      </div>

      {/* YouTube link + live preview */}
      <div>
        <label className="text-sm font-medium text-slate-700">YouTube link (optional)</label>
        <input
          name="ytVidLink"
          value={form.ytVidLink}
          onChange={handleChange}
          placeholder="https://www.youtube.com/watch?v=..."
          className={inputClass}
        />
        {!ytValid && (
          <p className="mt-1 text-xs text-red-600">This does not look like a valid YouTube link.</p>
        )}
        <VideoPlayer ytUrl={form.ytVidLink} title="Preview" ytLabel="YouTube preview" />
      </div>

      {/* PDF + preview link */}
      <div>
        <label className="text-sm font-medium text-slate-700">PDF material (optional)</label>
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) =>
            pickFile(e, { prefix: 'application/pdf', maxMb: MAX_PDF_MB, setter: setPdf, kindLabel: 'PDF' })
          }
          className={fileClass}
        />
        {pdf && (
          <>
            <p className="mt-1 text-xs text-slate-500">
              {pdf.name} ({mb(pdf.size)} MB)
            </p>
            <PdfViewer
              url={pdfPreview}
              title={pdf.name}
              label="Preview of the selected PDF"
              height={400}
            />
          </>
        )}
      </div>

      {saving && (video || pdf) && (
        <div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div className="h-full bg-blue-600 transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {progress < 100 ? `Uploading: ${progress}%` : 'Processing, please wait...'}
          </p>
        </div>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={saving || !form.title.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save section'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddSectionItemForm;