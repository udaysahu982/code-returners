import axios from 'axios';
import React, { useState } from 'react';

const API = 'http://localhost:8080/api/instructor/chapter';

const AddChapterForm = ({ courseId, onAdded, onCancel }) => {
  const [title, setTitle] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      const resp = await axios.post(`${API}/addChapter`, {
        courseId,
        title: title.trim(),
      });
      onAdded(resp.data); // parent adds the new chapter to its list
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to add the chapter.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-4 rounded-xl border border-blue-200 bg-blue-50/50 p-5"
    >
      <label className="text-sm font-medium text-slate-700">Chapter title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="e.g. Introduction to Java"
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
          {saving ? 'Saving...' : 'Save chapter'}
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

export default AddChapterForm;