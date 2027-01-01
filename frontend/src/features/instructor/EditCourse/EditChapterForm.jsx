import axios from 'axios';
import React, { useState } from 'react';

const API = 'http://localhost:8080/api/instructor/chapter';

const EditChapterForm = ({ chapter, onUpdated, onCancel }) => {
  const [title, setTitle] = useState(chapter.title || ''); // pre-filled
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await axios.put(`${API}/updateChapter`, {
        id: chapter.id, // same id, so the same chapter is updated
        courseId: chapter.courseId,
        title: title.trim(),
      });
      onUpdated();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update the chapter.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl border border-blue-200 bg-blue-50/50 p-5"
    >
      <p className="mb-3 font-semibold text-slate-800">Edit chapter</p>

      <label className="text-sm font-medium text-slate-700">Chapter ID</label>
      <input
        value={chapter.id}
        disabled
        className="mt-1 w-full rounded-lg border border-slate-200 bg-slate-100 px-3 py-2 text-sm text-slate-500"
      />

      <label className="mt-3 block text-sm font-medium text-slate-700">Chapter title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
        className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500"
      />

      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

      <div className="mt-4 flex gap-3">
        <button
          type="submit"
          disabled={saving || !title.trim()}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Update chapter'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-white"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditChapterForm;