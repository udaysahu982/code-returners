import axios from 'axios';
import React, { useState } from 'react';
import AddSectionItemForm from './AddSectionItemForm';
import EditChapterForm from './EditChapterForm';
import SectionItemCard from './SectionItemCard';

const API = 'http://localhost:8080/api/instructor/viewChapters';
const DELETEAPI = 'http://localhost:8080/api/instructor/delete';

// One chapter: header (with Edit / Delete) + its items. It loads its own items when opened.
const ChapterAccordion = ({ courseId, chapter, index, onChanged }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState(null); // null = not loaded yet
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(false);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError('');
      const resp = await axios.post(`${API}/sectionItems`, { courseId, sectionId: chapter.id });
      setItems(resp.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to load chapter content.');
    } finally {
      setLoading(false);
    }
  };

  const toggle = async () => {
    const opening = !isOpen;
    setIsOpen(opening);
    setShowForm(false);

    if (opening && !items) await loadItems(); // load only the first time
  };

  const handleItemAdded = async () => {
    setShowForm(false);
    await loadItems();
  };

  const handleDelete = async () => {
    if (!window.confirm(`Delete chapter "${chapter.title}" and all its sections?`)) return;
    try {
      await axios.delete(`${DELETEAPI}/deleteChapter/${chapter.id}`);
      onChanged(); // parent reloads the chapter list
    } catch (err) {
      alert(err.response?.data?.message || 'Unable to delete the chapter.');
    }
  };

  if (editing) {
    return (
      <EditChapterForm
        chapter={chapter}
        onUpdated={() => {
          setEditing(false);
          onChanged();
        }}
        onCancel={() => setEditing(false)}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="flex items-center gap-4 pr-5 transition hover:bg-slate-50">
        <button
          onClick={toggle}
          aria-expanded={isOpen}
          className="flex flex-1 items-center justify-between gap-4 px-5 py-4 text-left"
        >
          <span className="flex items-center gap-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 font-semibold text-blue-700">
              {index + 1}
            </span>
            <span className="font-semibold text-slate-800">{chapter.title}</span>
          </span>
          <span className={`text-slate-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
            ▾
          </span>
        </button>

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

      {isOpen && (
        <div className="space-y-3 border-t border-slate-100 bg-slate-50/60 p-5">
          {loading && <p className="text-sm text-slate-500">Loading content...</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}

          {items && items.length === 0 && !showForm && (
            <p className="text-sm text-slate-500">This chapter has no content yet.</p>
          )}

          {items &&
            items.map((item) => (
              <SectionItemCard key={item.id} item={item} onChanged={loadItems} />
            ))}

          {showForm ? (
            <AddSectionItemForm
              courseId={courseId}
              sectionId={chapter.id}
              onAdded={handleItemAdded}
              onCancel={() => setShowForm(false)}
            />
          ) : (
            items && (
              <button
                onClick={() => setShowForm(true)}
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                + Add Section
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
};

export default ChapterAccordion;