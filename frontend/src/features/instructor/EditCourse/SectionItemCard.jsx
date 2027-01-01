import axios from 'axios';
import React, { useState } from 'react';
import EditSectionItemForm from './EditSectionItemForm';

const API = 'http://localhost:8080/api/viewChapters';
const DELETEAPI = 'http://localhost:8080/api/instructor/section';

const SectionItemCard = ({ item, onChanged }) => {
  const [editing, setEditing] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm(`Delete section "${item.title}"?`)) return;
    try {
      await axios.delete(`${DELETEAPI}/deleteSectionItem/${item.id}`);
      onChanged();
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to delete the section.');
    }
  };

  if (editing) {
    return (
      <EditSectionItemForm
        item={item}
        onUpdated={() => {
          setEditing(false);
          onChanged();
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4">
      <div className="flex items-start justify-between gap-4">
        <p className="font-medium text-slate-800">{item.title}</p>

        <div className="flex shrink-0 gap-3 text-sm">
          <button
            onClick={() => setEditing(true)}
            className="font-medium text-blue-600 hover:text-blue-700"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="font-medium text-red-600 hover:text-red-700"
          >
            Delete
          </button>
        </div>
      </div>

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
};

export default SectionItemCard;