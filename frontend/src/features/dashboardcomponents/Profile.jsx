import React, { useEffect, useState } from "react";

/* ------------------------------------------------------------------ */
/*  Config                                                             */
/* ------------------------------------------------------------------ */

// Spring Boot endpoint that returns the logged-in user.
// Expected JSON shape is shown in MOCK_USERS below.
const API_URL = "http://localhost:8080/api/profile";

// Set to true to skip the API and preview all three roles with sample data.
const USE_MOCK_DATA = true;

const ROLE_META = {
  STUDENT: { label: "Student", accent: "#0f8b8d", tint: "#e3f4f4" },
  INSTRUCTOR: { label: "Instructor", accent: "#c27a0e", tint: "#fbefd9" },
  ADMIN: { label: "Admin", accent: "#4b3f9e", tint: "#ebe8f8" },
};

const MOCK_USERS = {
  STUDENT: {
    id: 1042,
    role: "STUDENT",
    name: "Aarti Sharma",
    email: "aarti.sharma@example.com",
    phone: "+91 98765 43210",
    location: "Indore, Madhya Pradesh",
    joinedOn: "2026-03-14",
    bio: "Returning to tech after a four-year career break. Focused on Java and Spring Boot.",
    student: {
      batch: "Java Full Stack – Jan 2026",
      attendance: 92,
      courses: [
        { title: "Core Java", progress: 100 },
        { title: "Spring Boot & REST", progress: 68 },
        { title: "SQL with MySQL", progress: 45 },
      ],
      assignments: { submitted: 14, pending: 3 },
      certificates: ["Core Java"],
    },
  },
  INSTRUCTOR: {
    id: 207,
    role: "INSTRUCTOR",
    name: "Rohan Verma",
    email: "rohan.verma@example.com",
    phone: "+91 91234 56780",
    location: "Bengaluru, Karnataka",
    joinedOn: "2025-08-01",
    bio: "Backend engineer and mentor with 9 years of Java experience.",
    instructor: {
      expertise: ["Java", "Spring Boot", "MySQL", "Microservices"],
      studentCount: 64,
      rating: 4.8,
      courses: [
        { title: "Spring Boot & REST", students: 28, nextSession: "Mon, 10:00 AM" },
        { title: "SQL with MySQL", students: 36, nextSession: "Wed, 2:00 PM" },
      ],
      pendingReviews: 11,
    },
  },
  ADMIN: {
    id: 1,
    role: "ADMIN",
    name: "Meera Nair",
    email: "meera.nair@example.com",
    phone: "+91 99887 76655",
    location: "Pune, Maharashtra",
    joinedOn: "2025-01-10",
    bio: "Runs operations and onboarding for Code Returners.",
    admin: {
      stats: { students: 312, instructors: 18, courses: 24, activeBatches: 6 },
      pendingApprovals: [
        { name: "Kavita Joshi", type: "Instructor application" },
        { name: "Neha Patil", type: "Student enrolment" },
        { name: "Sunil Rao", type: "Instructor application" },
      ],
      recentActivity: [
        "New batch “Java Full Stack – Mar 2026” created",
        "Course “React Basics” published",
        "12 students enrolled this week",
      ],
    },
  },
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join("");

const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "—";

/* ------------------------------------------------------------------ */
/*  Role sections                                                      */
/* ------------------------------------------------------------------ */

const StudentSection = ({ data }) => (
  <>
    <section className="cr-panel">
      <h2>My learning</h2>
      <p className="cr-muted">{data.batch}</p>
      <ul className="cr-courses">
        {data.courses.map((c) => (
          <li key={c.title}>
            <div className="cr-row">
              <span>{c.title}</span>
              <span className="cr-muted">{c.progress}%</span>
            </div>
            <div
              className="cr-bar"
              role="progressbar"
              aria-valuenow={c.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${c.title} progress`}
            >
              <span style={{ width: `${c.progress}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="cr-panel">
      <h2>Progress at a glance</h2>
      <dl className="cr-facts">
        <div>
          <dt>Attendance</dt>
          <dd>{data.attendance}%</dd>
        </div>
        <div>
          <dt>Assignments submitted</dt>
          <dd>{data.assignments.submitted}</dd>
        </div>
        <div>
          <dt>Assignments pending</dt>
          <dd>{data.assignments.pending}</dd>
        </div>
        <div>
          <dt>Certificates earned</dt>
          <dd>{data.certificates.length}</dd>
        </div>
      </dl>
      {data.certificates.length > 0 && (
        <p className="cr-muted">Certified in: {data.certificates.join(", ")}</p>
      )}
    </section>
  </>
);

const InstructorSection = ({ data }) => (
  <>
    <section className="cr-panel">
      <h2>My courses</h2>
      <ul className="cr-list">
        {data.courses.map((c) => (
          <li key={c.title}>
            <div>
              <strong>{c.title}</strong>
              <div className="cr-muted">{c.students} students enrolled</div>
            </div>
            <div className="cr-muted">Next session: {c.nextSession}</div>
          </li>
        ))}
      </ul>
    </section>

    <section className="cr-panel">
      <h2>Teaching summary</h2>
      <dl className="cr-facts">
        <div>
          <dt>Total students</dt>
          <dd>{data.studentCount}</dd>
        </div>
        <div>
          <dt>Average rating</dt>
          <dd>{data.rating} / 5</dd>
        </div>
        <div>
          <dt>Submissions to review</dt>
          <dd>{data.pendingReviews}</dd>
        </div>
      </dl>
      <div className="cr-tags">
        {data.expertise.map((e) => (
          <span key={e}>{e}</span>
        ))}
      </div>
    </section>
  </>
);

const AdminSection = ({ data }) => (
  <>
    <section className="cr-panel cr-wide">
      <h2>Platform overview</h2>
      <dl className="cr-facts">
        <div>
          <dt>Students</dt>
          <dd>{data.stats.students}</dd>
        </div>
        <div>
          <dt>Instructors</dt>
          <dd>{data.stats.instructors}</dd>
        </div>
        <div>
          <dt>Courses</dt>
          <dd>{data.stats.courses}</dd>
        </div>
        <div>
          <dt>Active batches</dt>
          <dd>{data.stats.activeBatches}</dd>
        </div>
      </dl>
    </section>

    <section className="cr-panel">
      <h2>Waiting for approval</h2>
      <ul className="cr-list">
        {data.pendingApprovals.map((p) => (
          <li key={p.name}>
            <div>
              <strong>{p.name}</strong>
              <div className="cr-muted">{p.type}</div>
            </div>
            <button type="button" className="cr-btn cr-btn-small">
              Review
            </button>
          </li>
        ))}
      </ul>
    </section>

    <section className="cr-panel">
      <h2>Recent activity</h2>
      <ul className="cr-plain">
        {data.recentActivity.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </section>
  </>
);

/* ------------------------------------------------------------------ */
/*  Edit form                                                          */
/* ------------------------------------------------------------------ */

const EditForm = ({ user, onSave, onCancel, saving }) => {
  const [draft, setDraft] = useState({
    name: user.name,
    phone: user.phone || "",
    location: user.location || "",
    bio: user.bio || "",
  });

  const change = (e) => setDraft({ ...draft, [e.target.name]: e.target.value });

  return (
    <div className="cr-edit">
      <label>
        Full name
        <input name="name" value={draft.name} onChange={change} />
      </label>
      <label>
        Phone
        <input name="phone" value={draft.phone} onChange={change} />
      </label>
      <label>
        Location
        <input name="location" value={draft.location} onChange={change} />
      </label>
      <label className="cr-edit-wide">
        About you
        <textarea name="bio" rows={3} value={draft.bio} onChange={change} />
      </label>
      <div className="cr-edit-actions">
        <button
          type="button"
          className="cr-btn"
          disabled={saving || !draft.name.trim()}
          onClick={() => onSave(draft)}
        >
          {saving ? "Saving…" : "Save changes"}
        </button>
        <button type="button" className="cr-btn cr-btn-ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Page                                                               */
/* ------------------------------------------------------------------ */

const Profile = () => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewRole, setPreviewRole] = useState("STUDENT"); // only used with mock data

  /* Load the profile */
  useEffect(() => {
    if (USE_MOCK_DATA) {
      setUser(MOCK_USERS[previewRole]);
      setStatus("ready");
      return;
    }

    const controller = new AbortController();
    setStatus("loading");

    fetch(API_URL, {
      signal: controller.signal,
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
      },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setStatus("ready");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });

    return () => controller.abort();
  }, [previewRole]);

  /* Save edits */
  const saveProfile = async (changes) => {
    setSaving(true);
    try {
      if (!USE_MOCK_DATA) {
        const res = await fetch(API_URL, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
          },
          body: JSON.stringify(changes),
        });
        if (!res.ok) throw new Error("Save failed");
      }
      setUser((u) => ({ ...u, ...changes }));
      setEditing(false);
    } catch (e) {
      alert("We couldn't save your changes. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  };

  if (status === "loading") {
    return (
      <main className="cr-page">
        <style>{styles}</style>
        <p className="cr-state">Loading your profile…</p>
      </main>
    );
  }

  if (status === "error" || !user) {
    return (
      <main className="cr-page">
        <style>{styles}</style>
        <p className="cr-state">
          We couldn't load your profile. Make sure you're signed in and the server is
          running, then refresh the page.
        </p>
      </main>
    );
  }

  const meta = ROLE_META[user.role] || ROLE_META.STUDENT;

  return (
    <main
      className="cr-page"
      style={{ "--accent": meta.accent, "--tint": meta.tint }}
    >
      <style>{styles}</style>

      {USE_MOCK_DATA && (
        <div className="cr-preview" role="group" aria-label="Preview as role">
          <span>Preview as</span>
          {Object.keys(ROLE_META).map((r) => (
            <button
              key={r}
              type="button"
              className={r === previewRole ? "is-active" : ""}
              onClick={() => {
                setEditing(false);
                setPreviewRole(r);
              }}
            >
              {ROLE_META[r].label}
            </button>
          ))}
        </div>
      )}

      {/* Header */}
      <header className="cr-header">
        <div className="cr-avatar" aria-hidden="true">
          {initials(user.name)}
        </div>
        <div className="cr-identity">
          <h1>{user.name}</h1>
          <p className="cr-muted">{user.email}</p>
          <span className="cr-role">{meta.label}</span>
        </div>
        {!editing && (
          <button
            type="button"
            className="cr-btn cr-btn-ghost"
            onClick={() => setEditing(true)}
          >
            Edit profile
          </button>
        )}
      </header>

      {/* Personal details */}
      <section className="cr-panel cr-wide">
        {editing ? (
          <EditForm
            user={user}
            saving={saving}
            onSave={saveProfile}
            onCancel={() => setEditing(false)}
          />
        ) : (
          <>
            {user.bio && <p className="cr-bio">{user.bio}</p>}
            <dl className="cr-details">
              <div>
                <dt>Phone</dt>
                <dd>{user.phone || "Not added"}</dd>
              </div>
              <div>
                <dt>Location</dt>
                <dd>{user.location || "Not added"}</dd>
              </div>
              <div>
                <dt>Member since</dt>
                <dd>{formatDate(user.joinedOn)}</dd>
              </div>
              <div>
                <dt>User ID</dt>
                <dd>#{user.id}</dd>
              </div>
            </dl>
          </>
        )}
      </section>

      {/* Role-specific content */}
      <div className="cr-grid">
        {user.role === "STUDENT" && user.student && (
          <StudentSection data={user.student} />
        )}
        {user.role === "INSTRUCTOR" && user.instructor && (
          <InstructorSection data={user.instructor} />
        )}
        {user.role === "ADMIN" && user.admin && <AdminSection data={user.admin} />}
      </div>
    </main>
  );
};

export default Profile;

/* ------------------------------------------------------------------ */
/*  Styles (scoped with the cr- prefix so they won't clash)            */
/* ------------------------------------------------------------------ */

const styles = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@500;700&family=Source+Sans+3:wght@400;600&display=swap');

.cr-page {
  --ink: #1b2233;
  --muted: #5d6679;
  --line: #dde1e8;
  --paper: #f6f7f9;
  --card: #ffffff;
  --accent: #0f8b8d;
  --tint: #e3f4f4;
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 20px 64px;
  font-family: 'Source Sans 3', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: var(--ink);
  background: var(--paper);
  min-height: 100vh;
  box-sizing: border-box;
}
.cr-page *, .cr-page *::before, .cr-page *::after { box-sizing: border-box; }
.cr-page h1, .cr-page h2 {
  font-family: 'Bricolage Grotesque', system-ui, sans-serif;
  margin: 0;
  line-height: 1.2;
}
.cr-page h1 { font-size: 1.9rem; }
.cr-page h2 { font-size: 1.15rem; margin-bottom: 12px; }
.cr-page p { margin: 0; }
.cr-page ul { margin: 0; padding: 0; list-style: none; }
.cr-page dl, .cr-page dd { margin: 0; }

.cr-muted { color: var(--muted); font-size: 0.95rem; }
.cr-state { padding: 80px 0; text-align: center; color: var(--muted); }

/* Preview switcher */
.cr-preview {
  display: flex; align-items: center; gap: 8px;
  margin-bottom: 20px; font-size: 0.9rem; color: var(--muted);
}
.cr-preview button {
  font: inherit; padding: 4px 12px; border-radius: 999px;
  border: 1px solid var(--line); background: var(--card); color: var(--ink); cursor: pointer;
}
.cr-preview button.is-active { background: var(--accent); border-color: var(--accent); color: #fff; }

/* Header */
.cr-header {
  display: flex; align-items: center; gap: 20px;
  padding: 24px; margin-bottom: 16px;
  background: var(--card); border: 1px solid var(--line);
  border-left: 6px solid var(--accent); border-radius: 10px;
}
.cr-avatar {
  flex: none; width: 76px; height: 76px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--accent); color: #fff;
  font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 1.6rem;
}
.cr-identity { flex: 1; min-width: 0; }
.cr-role {
  display: inline-block; margin-top: 8px; padding: 2px 12px;
  border-radius: 999px; background: var(--tint); color: var(--accent);
  font-weight: 600; font-size: 0.9rem;
}

/* Panels */
.cr-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; margin-top: 16px; }
.cr-panel {
  background: var(--card); border: 1px solid var(--line);
  border-radius: 10px; padding: 22px;
}
.cr-wide { grid-column: 1 / -1; }
.cr-bio { margin-bottom: 16px; max-width: 70ch; }

.cr-details { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.cr-details dt, .cr-facts dt { color: var(--muted); font-size: 0.9rem; }
.cr-details dd { font-weight: 600; overflow-wrap: anywhere; }

.cr-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 16px; }
.cr-facts dd {
  font-family: 'Bricolage Grotesque', sans-serif;
  font-size: 1.7rem; font-weight: 700; color: var(--accent);
}

/* Lists */
.cr-list li {
  display: flex; justify-content: space-between; align-items: center; gap: 12px;
  padding: 12px 0; border-bottom: 1px solid var(--line);
}
.cr-list li:last-child { border-bottom: 0; padding-bottom: 0; }
.cr-plain li { padding: 8px 0; border-bottom: 1px solid var(--line); }
.cr-plain li:last-child { border-bottom: 0; }

.cr-courses { margin-top: 16px; display: grid; gap: 16px; }
.cr-row { display: flex; justify-content: space-between; margin-bottom: 6px; }
.cr-bar { height: 8px; border-radius: 999px; background: var(--tint); overflow: hidden; }
.cr-bar span { display: block; height: 100%; background: var(--accent); border-radius: 999px; }

.cr-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.cr-tags span {
  padding: 3px 12px; border-radius: 999px; font-size: 0.9rem;
  border: 1px solid var(--line); background: var(--paper);
}

/* Buttons */
.cr-btn {
  font: inherit; font-weight: 600; cursor: pointer;
  padding: 9px 18px; border-radius: 8px;
  border: 1px solid var(--accent); background: var(--accent); color: #fff;
}
.cr-btn:disabled { opacity: 0.6; cursor: default; }
.cr-btn-ghost { background: transparent; color: var(--accent); }
.cr-btn-small { padding: 5px 12px; font-size: 0.9rem; }
.cr-btn:focus-visible, .cr-preview button:focus-visible,
.cr-edit input:focus-visible, .cr-edit textarea:focus-visible {
  outline: 3px solid var(--accent); outline-offset: 2px;
}

/* Edit form */
.cr-edit { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
.cr-edit label { display: grid; gap: 6px; font-weight: 600; font-size: 0.95rem; }
.cr-edit input, .cr-edit textarea {
  font: inherit; font-weight: 400; padding: 9px 12px;
  border: 1px solid var(--line); border-radius: 8px; background: #fff; color: var(--ink);
}
.cr-edit-wide, .cr-edit-actions { grid-column: 1 / -1; }
.cr-edit-actions { display: flex; gap: 10px; }

/* Responsive */
@media (max-width: 760px) {
  .cr-grid, .cr-edit { grid-template-columns: 1fr; }
  .cr-details { grid-template-columns: repeat(2, 1fr); }
  .cr-header { flex-wrap: wrap; }
}
`;