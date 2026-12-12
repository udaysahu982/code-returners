import axios from 'axios';
import React, { useState } from 'react';
import VideoPlayer from '../../courses/CourseSection/VideoPlayer';
import useObjectUrl from './useObjectUrl';
import { getYouTubeEmbedUrl, pdfUrl } from './media';

const API = 'http://localhost:8080/api/edit';
const MAX_VIDEO_MB = 500; // keep in sync with spring.servlet.multipart.max-file-size
const MAX_PDF_MB = 20;

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500';
const fileClass =
  'mt-2 block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-blue-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-blue-700 hover:file:bg-blue-100';

const mb = (bytes) => (bytes / (1024 * 1024)).toFixed(1);

const EditSectionItemForm = ({ item, onUpdated, onCancel }) => {
  // pre-filled with the existing values
  const [form, setForm] = useState({
    title: item.title || '',
    description: item.description || '',
    ytVidLink: item.ytVidLink || '',
  });
  const [video, setVideo] = useState(null); // new video, only if replacing
  const [removeVideo, setRemoveVideo] = useState(false);
  const [pdf, setPdf] = useState(null); // new pdf, only if replacing
  const [removePdf, setRemovePdf] = useState(false);
  const [progress, setProgress] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const videoPreview = useObjectUrl(video);
  const pdfPreview = useObjectUrl(pdf);
  const ytValid = !form.ytVidLink.trim() || !!getYouTubeEmbedUrl(form.ytVidLink);

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const pickFile = (e, { prefix, maxMb, setter, kindLabel, afterPick }) => {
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
    setter(file);
    return afterPick();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!ytValid) return setError('That does not look like a valid YouTube link.');
    try {
      setSaving(true);
      setError('');
      setProgress(0);

      const data = new FormData();
      data.append('id', item.id); // same id, so the same section is updated
      data.append('title', form.title.trim());
      data.append('description', form.description.trim());
      data.append('ytVidLink', form.ytVidLink.trim());
      data.append('removeVideo', removeVideo);
      data.append('removePdf', removePdf);
      if (video) data.append('video', video); // no file sent = keep the current video
      if (pdf) data.append('pdf', pdf); // no file sent = keep the current pdf

      await axios.put(`${API}/updateSectionItem`, data, {
        onUploadProgress: (evt) => {
          if (evt.total) setProgress(Math.round((evt.loaded * 100) / evt.total));
        },
      });
      return onUpdated();
    } catch (err) {
      return setError(err.response?.data?.message || 'Unable to update the section.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-blue-200 bg-white p-4"
    >
      <p className="font-semibold text-slate-800">Edit section</p>

      <div>
        <label className="text-sm font-medium text-slate-700">Section ID</label>
        <input
          value={item.id}
          disabled
          className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">Title</label>
        <input name="title" value={form.title} onChange={handleChange} className={inputClass} />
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

      {/* ---------- Uploaded video ---------- */}
      <div>
        <label className="text-sm font-medium text-slate-700">Video</label>

        {/* Currently uploaded video */}
        {item.vidLink && !video && !removeVideo && (
          <>
            <VideoPlayer url={item.vidLink} title={form.title} label="Currently uploaded video" />
            <button
              type="button"
              onClick={() => setRemoveVideo(true)}
              className="mt-2 text-sm text-red-600 hover:underline"
            >
              Remove video
            </button>
          </>
        )}

        {item.vidLink && removeVideo && (
          <p className="mt-1 text-sm text-slate-600">
            The video will be removed when you save.{' '}
            <button
              type="button"
              onClick={() => setRemoveVideo(false)}
              className="text-blue-600 hover:underline"
            >
              Undo
            </button>
          </p>
        )}

        {!item.vidLink && !video && (
          <p className="mt-1 text-sm text-slate-500">No video uploaded yet.</p>
        )}

        {/* Newly selected video, before saving */}
        {video && (
          <VideoPlayer
            url={videoPreview}
            title="New video"
            label={`New video (not saved yet): ${video.name}, ${mb(video.size)} MB`}
          />
        )}

        <input
          type="file"
          accept="video/*"
          onChange={(e) =>
            pickFile(e, {
              prefix: 'video/',
              maxMb: MAX_VIDEO_MB,
              setter: setVideo,
              kindLabel: 'video',
              afterPick: () => setRemoveVideo(false),
            })
          }
          className={fileClass}
        />
        {item.vidLink && !video && (
          <p className="mt-1 text-xs text-slate-500">
            Choose a file only if you want to replace the current video.
          </p>
        )}
      </div>

      {/* ---------- YouTube ---------- */}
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
        <VideoPlayer ytUrl={form.ytVidLink} title={form.title} ytLabel="YouTube preview" />
      </div>

      {/* ---------- PDF ---------- */}
      <div>
        <label className="text-sm font-medium text-slate-700">PDF material</label>

        {item.hasFile && !pdf && !removePdf && (
          <div className="mt-1 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm">
            <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700">PDF</span>
            <span className="text-slate-700">Currently uploaded PDF</span>
            <a
              href={pdfUrl(item.id)}
              target="_blank"
              rel="noreferrer"
              className="text-blue-600 hover:underline"
            >
              View
            </a>
            <button
              type="button"
              onClick={() => setRemovePdf(true)}
              className="text-red-600 hover:underline"
            >
              Remove
            </button>
          </div>
        )}

        {item.hasFile && removePdf && (
          <p className="mt-1 text-sm text-slate-600">
            The PDF will be removed when you save.{' '}
            <button
              type="button"
              onClick={() => setRemovePdf(false)}
              className="text-blue-600 hover:underline"
            >
              Undo
            </button>
          </p>
        )}

        {!item.hasFile && !pdf && <p className="mt-1 text-sm text-slate-500">No PDF uploaded yet.</p>}

        {pdf && (
          <p className="mt-1 text-sm text-slate-600">
            New PDF (not saved yet): {pdf.name} ({mb(pdf.size)} MB){' '}
            <a href={pdfPreview} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">
              Preview
            </a>
          </p>
        )}

        <input
          type="file"
          accept="application/pdf"
          onChange={(e) =>
            pickFile(e, {
              prefix: 'application/pdf',
              maxMb: MAX_PDF_MB,
              setter: setPdf,
              kindLabel: 'PDF',
              afterPick: () => setRemovePdf(false),
            })
          }
          className={fileClass}
        />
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
          {saving ? 'Saving...' : 'Update section'}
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

export default EditSectionItemForm;
