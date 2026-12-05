import axios from 'axios';
import React, { useState } from 'react';
import AddSectionItemForm from './AddSectionItemForm';
import SectionItemCard from './SectionItemCard';

const ITEMS_API = 'http://localhost:8080/api/viewChapters/sectionItems';

// One chapter: header + its items. It loads its own items when opened.
const ChapterAccordion = ({ courseId, chapter, index }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState(null); // null = not loaded yet
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError('');
      const resp = await axios.post(ITEMS_API, { courseId, sectionId: chapter.id });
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

  // After saving, reload the items from the server
  const handleItemAdded = async () => {
    setShowForm(false);
    await loadItems();
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        onClick={toggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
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

      {isOpen && (
        <div className="space-y-3 border-t border-slate-100 bg-slate-50/60 p-5">
          {loading && <p className="text-sm text-slate-500">Loading content...</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}

          {items && items.length === 0 && !showForm && (
            <p className="text-sm text-slate-500">This chapter has no content yet.</p>
          )}

          {items && items.map((item) => <SectionItemCard key={item.id} item={item} />)}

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