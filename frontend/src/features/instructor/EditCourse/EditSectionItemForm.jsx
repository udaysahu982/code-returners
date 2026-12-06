import axios from 'axios';
import React, { useState } from 'react';

const API = 'http://localhost:8080/api/edit';

const inputClass =
  'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500';

const EditSectionItemForm = ({ item, onUpdated, onCancel }) => {
  // pre-filled with the existing values
  const [form, setForm] = useState({
    title: item.title || '',
    description: item.description || '',
    vidLink: item.vidLink || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      setError('');
      await axios.put(`${API}/updateSectionItem`, {
        id: item.id, // same id, so the same section is updated
        courseId: item.courseId,
        sectionId: item.sectionId,
        title: form.title.trim(),
        description: form.description.trim(),
        vidLink: form.vidLink.trim(),
      });
      onUpdated();
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to update the section.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-lg border border-blue-200 bg-white p-4"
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

      <div>
        <label className="text-sm font-medium text-slate-700">Video link (optional)</label>
        <input name="vidLink" value={form.vidLink} onChange={handleChange} className={inputClass} />
      </div>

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
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditSectionItemForm;