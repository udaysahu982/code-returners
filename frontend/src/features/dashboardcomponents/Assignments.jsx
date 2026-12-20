import React, { useEffect, useMemo, useState } from "react";

// Change this to match your Spring Boot controller, e.g. @GetMapping("/api/assignments")
const API_URL = "/api/assignments";

// Sample data, used until the backend responds (or if it is not running yet).
const SAMPLE = [
  {
    id: 1,
    title: "Build a REST API with Spring Boot",
    course: "Java Backend",
    dueDate: "2026-12-28",
    points: 100,
    description:
      "Create a small REST API for managing books. It should store data in MySQL through Spring Data JPA.",
    requirements: [
      "CRUD endpoints for /api/books",
      "Validation on title and author",
      "A README that explains how to run the project",
    ],
    status: "pending",
  },
  {
    id: 2,
    title: "JPA entity relationships",
    course: "Java Backend",
    dueDate: "2026-12-15",
    points: 50,
    description:
      "Model a one-to-many relationship between Author and Book, and show that it works with a short test.",
    requirements: ["Author and Book entities", "Bidirectional mapping", "One passing test"],
    status: "pending",
  },
  {
    id: 3,
    title: "React components and props",
    course: "Frontend Basics",
    dueDate: "2026-12-18",
    points: 40,
    description: "Split a profile page into reusable components and pass data down with props.",
    requirements: ["At least 3 components", "No prop drilling deeper than 2 levels"],
    status: "submitted",
    submission: { link: "https://github.com/student/profile-page", note: "" },
  },
  {
    id: 4,
    title: "SQL joins worksheet",
    course: "Databases",
    dueDate: "2026-12-05",
    points: 30,
    description: "Answer the ten join questions using the sample schema provided in class.",
    requirements: ["All 10 queries", "Short note on INNER vs LEFT JOIN"],
    status: "graded",
    submission: { link: "https://github.com/student/sql-joins", note: "" },
    grade: 27,
    feedback: "Clean queries. Question 8 needed a LEFT JOIN to keep customers with no orders.",
  },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "To do" },
  { key: "submitted", label: "Submitted" },
  { key: "graded", label: "Graded" },
];

// Full class names (not built dynamically) so Tailwind can detect them.
const BADGE = {
  pending: "bg-amber-100 text-amber-800",
  overdue: "bg-red-100 text-red-700",
  submitted: "bg-blue-100 text-blue-700",
  graded: "bg-emerald-100 text-emerald-700",
};
const STATUS_TEXT = { pending: "To do", overdue: "Overdue", submitted: "Submitted", graded: "Graded" };

const TODAY = () => new Date(new Date().toDateString());

const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

// Overdue is derived from the due date, so the backend only stores pending/submitted/graded.
const effectiveStatus = (a) =>
  a.status === "pending" && new Date(a.dueDate + "T00:00:00") < TODAY() ? "overdue" : a.status;

const dueLabel = (a) => {
  if (a.status !== "pending") return `Due ${formatDate(a.dueDate)}`;
  const days = Math.round((new Date(a.dueDate + "T00:00:00") - TODAY()) / 86400000);
  if (days < 0) return `Was due ${formatDate(a.dueDate)}`;
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";
  return `Due in ${days} days`;
};

const isUrl = (v) => {
  try {
    const u = new URL(v);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};

const Badge = ({ status }) => (
  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${BADGE[status]}`}>
    {STATUS_TEXT[status]}
  </span>
);

const Assignments = () => {
  const [items, setItems] = useState(SAMPLE);
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);

  // Load from the backend; keep sample data if the request fails.
  useEffect(() => {
    let cancelled = false;
    fetch(API_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length) setItems(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const counts = useMemo(() => {
    const c = { all: items.length, pending: 0, submitted: 0, graded: 0 };
    items.forEach((a) => {
      c[a.status] = (c[a.status] || 0) + 1;
    });
    return c;
  }, [items]);

  const visible = useMemo(() => {
    const list = filter === "all" ? items : items.filter((a) => a.status === filter);
    return [...list].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  }, [items, filter]);

  const selected = items.find((a) => a.id === selectedId) || null;

  const handleSubmit = async (id, submission) => {
    // Optimistic update, then tell the backend. Adjust the URL/method to your controller.
    setItems((prev) => prev.map((a) => (a.id === id ? { ...a, status: "submitted", submission } : a)));
    try {
      await fetch(`${API_URL}/${id}/submission`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
      });
    } catch {
      /* backend not available yet; local state still reflects the submission */
    }
  };

  const toDo = counts.pending;

  return (
    <section className="min-h-full bg-slate-50 p-4 text-slate-900 sm:p-7" aria-labelledby="asg-title">
      <header>
        <h1 id="asg-title" className="mb-1 text-3xl font-bold tracking-tight">
          Assignments
        </h1>
        <p className="text-[15px] text-slate-500">
          {toDo === 0 ? "Nothing left to submit." : `${toDo} ${toDo === 1 ? "assignment" : "assignments"} left to submit.`}
        </p>
      </header>

      <div className="mb-4 mt-5 flex flex-wrap gap-1 border-b border-slate-200" role="tablist" aria-label="Filter assignments">
        {FILTERS.map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f.key)}
              className={`-mb-px border-b-2 px-3.5 py-2.5 text-sm font-medium focus-visible:outline-2 focus-visible:outline-blue-700 ${
                active
                  ? "border-blue-700 text-blue-700"
                  : "border-transparent text-slate-500 hover:text-slate-900"
              }`}
            >
              {f.label}
              <span className="ml-1.5 font-mono text-xs text-slate-500">{counts[f.key] || 0}</span>
            </button>
          );
        })}
      </div>

      <div className="grid items-start gap-5 md:grid-cols-[minmax(280px,380px)_1fr]">
        <ul className="divide-y divide-slate-200 overflow-hidden rounded-md border border-slate-200 bg-white">
          {visible.length === 0 && (
            <li className="px-4 py-7 text-center text-sm text-slate-500">No assignments in this view.</li>
          )}
          {visible.map((a) => {
            const s = effectiveStatus(a);
            const active = a.id === selectedId;
            return (
              <li key={a.id}>
                <button
                  onClick={() => setSelectedId(a.id)}
                  aria-current={active}
                  className={`block w-full border-l-[3px] px-4 py-3.5 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700 ${
                    active ? "border-blue-700 bg-blue-50" : "border-transparent hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2.5">
                    <span className="text-[15px] font-medium">{a.title}</span>
                    <Badge status={s} />
                  </div>
                  <div className="mt-1 text-[13px] text-slate-500">
                    {a.course}, {dueLabel(a)}
                  </div>
                </button>
              </li>
            );
          })}
        </ul>

        {selected ? (
          <Detail key={selected.id} a={selected} onSubmit={handleSubmit} />
        ) : (
          <div className="rounded-md border border-dashed border-slate-300 bg-white px-6 py-12 text-center text-slate-500">
            Select an assignment to see the details and submit your work.
          </div>
        )}
      </div>
    </section>
  );
};

const Detail = ({ a, onSubmit }) => {
  const s = effectiveStatus(a);
  const [link, setLink] = useState(a.submission?.link || "");
  const [note, setNote] = useState(a.submission?.note || "");
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);

  const canSubmit = a.status === "pending" || editing;

  const submit = (e) => {
    e.preventDefault();
    if (!isUrl(link.trim())) {
      setError("Enter a full link starting with https://, for example your GitHub repository.");
      return;
    }
    setError("");
    setEditing(false);
    onSubmit(a.id, { link: link.trim(), note: note.trim() });
  };

  const inputCls =
    "w-full rounded border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus-visible:border-blue-700 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700";

  return (
    <article className="rounded-md border border-slate-200 bg-white p-6 md:sticky md:top-4">
      <h2 className="mb-1.5 text-xl font-bold">{a.title}</h2>
      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-slate-500">
        <span>{a.course}</span>
        <span>
          Due <b className="font-medium text-slate-900">{formatDate(a.dueDate)}</b>
        </span>
        <span>
          <b className="font-medium text-slate-900">{a.points}</b> points
        </span>
        <Badge status={s} />
      </div>

      <p className="mb-4 max-w-prose text-[15px] leading-relaxed">{a.description}</p>

      {a.requirements?.length > 0 && (
        <>
          <h3 className="mb-2 mt-5 text-sm font-bold">What to include</h3>
          <ul className="max-w-prose list-disc space-y-1 pl-5 text-sm leading-relaxed">
            {a.requirements.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </>
      )}

      {a.status === "graded" && (
        <div className="mt-5 rounded-md bg-emerald-50 px-4 py-3.5 text-sm leading-normal">
          <strong className="font-mono text-lg text-emerald-700">
            {a.grade}/{a.points}
          </strong>
          {a.feedback && <div>{a.feedback}</div>}
        </div>
      )}

      {canSubmit ? (
        <form className="mt-5 grid max-w-xl gap-3.5 border-t border-slate-200 pt-5" onSubmit={submit} noValidate>
          <div>
            <label htmlFor={`link-${a.id}`} className="mb-1.5 block text-sm font-medium">
              Link to your work
            </label>
            <input
              id={`link-${a.id}`}
              type="url"
              placeholder="https://github.com/you/project"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              aria-invalid={!!error}
              aria-describedby={error ? `err-${a.id}` : undefined}
              className={`${inputCls} font-mono text-[13px]`}
            />
          </div>
          <div>
            <label htmlFor={`note-${a.id}`} className="mb-1.5 block text-sm font-medium">
              Note for your instructor (optional)
            </label>
            <textarea
              id={`note-${a.id}`}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className={`${inputCls} min-h-[84px] resize-y`}
            />
          </div>
          {error && (
            <p id={`err-${a.id}`} role="alert" className="text-[13px] text-red-700">
              {error}
            </p>
          )}
          <div className="flex items-center gap-2.5">
            <button
              type="submit"
              className="rounded bg-blue-700 px-[18px] py-2 text-sm font-medium text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              {editing ? "Resubmit" : "Submit assignment"}
            </button>
            {editing && (
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="text-sm text-blue-700 underline"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      ) : (
        a.submission && (
          <div className="mt-5 text-sm leading-relaxed">
            Submitted:{" "}
            <code className="break-all rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[13px]">
              {a.submission.link}
            </code>
            {a.status === "submitted" && (
              <>
                {" "}
                <button onClick={() => setEditing(true)} className="text-blue-700 underline">
                  Change submission
                </button>
              </>
            )}
          </div>
        )
      )}
    </article>
  );
};

export default Assignments;
