import React, { useMemo, useState } from 'react'

/* ------------------------------------------------------------------ */
/*  Mock data. Replace with fetch() calls to your Spring Boot API,      */
/*  e.g. GET /api/progress/admin, /api/progress/faculty/{id},           */
/*  /api/progress/student/{id}. Shapes below can be your DTOs.          */
/* ------------------------------------------------------------------ */

const COURSES = [
  { name: 'Java Fundamentals', enrolled: 142, completion: 88 },
  { name: 'SQL and MySQL', enrolled: 138, completion: 74 },
  { name: 'Spring Boot', enrolled: 121, completion: 57 },
  { name: 'React', enrolled: 96, completion: 41 },
  { name: 'Data Structures', enrolled: 110, completion: 33 },
]

const FACULTY = [
  { name: 'Dr. Meera Joshi', batches: 3, students: 54, avg: 78, pending: 6 },
  { name: 'Prof. Sanjay Patil', batches: 2, students: 41, avg: 64, pending: 14 },
  { name: 'Ms. Neha Deshmukh', batches: 2, students: 37, avg: 71, pending: 3 },
  { name: 'Mr. Rohan Iyer', batches: 1, students: 22, avg: 49, pending: 9 },
]

const WEEKLY_SUBMISSIONS = [212, 240, 198, 265, 281, 254, 302, 318]

const BATCH_STUDENTS = [
  { id: 1, name: 'Aarav Kulkarni', progress: 92, lastActive: 0, pending: 0 },
  { id: 2, name: 'Isha Bhosale', progress: 85, lastActive: 1, pending: 1 },
  { id: 3, name: 'Kabir Shah', progress: 67, lastActive: 2, pending: 2 },
  { id: 4, name: 'Diya Menon', progress: 74, lastActive: 3, pending: 0 },
  { id: 5, name: 'Vihaan Rane', progress: 31, lastActive: 9, pending: 4 },
  { id: 6, name: 'Ananya Gokhale', progress: 58, lastActive: 4, pending: 1 },
  { id: 7, name: 'Arjun Pawar', progress: 22, lastActive: 12, pending: 5 },
  { id: 8, name: 'Saanvi Kale', progress: 96, lastActive: 0, pending: 0 },
]

const REVIEW_QUEUE = [
  { student: 'Vihaan Rane', task: 'REST API with JPA', due: '2 days overdue' },
  { student: 'Arjun Pawar', task: 'Join queries lab', due: '4 days overdue' },
  { student: 'Kabir Shah', task: 'Login form in React', due: 'Due today' },
  { student: 'Ananya Gokhale', task: 'Linked list problems', due: 'Due tomorrow' },
]

const MY_MODULES = [
  { name: 'Java Fundamentals', done: 24, total: 24 },
  { name: 'SQL and MySQL', done: 18, total: 20 },
  { name: 'Spring Boot', done: 11, total: 22 },
  { name: 'React', done: 3, total: 18 },
  { name: 'Data Structures', done: 0, total: 26 },
]

const MY_DEADLINES = [
  { task: 'Spring Data JPA repositories', course: 'Spring Boot', due: 'Tomorrow' },
  { task: 'Normalisation worksheet', course: 'SQL and MySQL', due: 'In 3 days' },
  { task: 'JSP and JSTL mini-project', course: 'Spring Boot', due: 'In 6 days' },
]

const MY_FEEDBACK = {
  from: 'Dr. Meera Joshi',
  when: 'Yesterday',
  text: 'Your service layer is clean. Move the validation out of the controller and add a test for the empty-cart case.',
}

// 12 weeks x 7 days of activity levels (0-3), deterministic so the demo is stable
const HEAT = Array.from({ length: 84 }, (_, i) => {
  const n = Math.sin(i * 12.9898) * 43758.5453
  const r = n - Math.floor(n)
  return r < 0.28 ? 0 : r < 0.55 ? 1 : r < 0.82 ? 2 : 3
})

const ROLES = [
  { key: 'admin', label: 'Admin' },
  { key: 'faculty', label: 'Faculty' },
  { key: 'student', label: 'Student' },
]

const statusOf = (s) => {
  if (s.progress >= 90) return { label: 'Ahead', tone: 'done' }
  if (s.lastActive >= 7 || s.progress < 35) return { label: 'At risk', tone: 'risk' }
  if (s.progress < 60) return { label: 'Behind', tone: 'warn' }
  return { label: 'On track', tone: 'ok' }
}

/* ------------------------------ pieces ------------------------------ */

const Bar = ({ value, tone = 'ok', label }) => (
  <div
    className="pg-bar"
    role="progressbar"
    aria-valuenow={value}
    aria-valuemin={0}
    aria-valuemax={100}
    aria-label={label}
  >
    <span className={`pg-bar-fill pg-${tone}`} style={{ width: `${value}%` }} />
  </div>
)

const Pill = ({ tone, children }) => <span className={`pg-pill pg-pill-${tone}`}>{children}</span>

const Panel = ({ title, note, children, wide }) => (
  <section className={`pg-panel${wide ? ' pg-wide' : ''}`}>
    <header className="pg-panel-head">
      <h2>{title}</h2>
      {note && <p>{note}</p>}
    </header>
    {children}
  </section>
)

const Figure = ({ value, label, tone }) => (
  <div className={`pg-figure${tone ? ` pg-figure-${tone}` : ''}`}>
    <strong>{value}</strong>
    <span>{label}</span>
  </div>
)

const toneForPct = (p) => (p >= 75 ? 'done' : p >= 50 ? 'ok' : p >= 35 ? 'warn' : 'risk')

/* ------------------------------- views ------------------------------ */

const AdminView = () => {
  const max = Math.max(...WEEKLY_SUBMISSIONS)
  return (
    <>
      <div className="pg-figures">
        <Figure value="263" label="Students enrolled" />
        <Figure value="211" label="Active in the last 7 days" />
        <Figure value="64%" label="Average course completion" />
        <Figure value="31" label="Students at risk" tone="risk" />
      </div>

      <div className="pg-grid">
        <Panel title="Completion by course" note="Share of enrolled students who finished each course.">
          <ul className="pg-rows">
            {COURSES.map((c) => (
              <li key={c.name}>
                <div className="pg-row-top">
                  <span>{c.name}</span>
                  <span className="pg-muted">
                    {c.completion}% of {c.enrolled}
                  </span>
                </div>
                <Bar value={c.completion} tone={toneForPct(c.completion)} label={`${c.name} completion`} />
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Submissions per week" note="Assignments submitted across all batches, last 8 weeks.">
          <div className="pg-columns" role="img" aria-label="Weekly submissions rising from 212 to 318">
            {WEEKLY_SUBMISSIONS.map((v, i) => (
              <div key={i} className="pg-column">
                <span className="pg-column-val">{v}</span>
                <span
                  className={`pg-column-bar${i === WEEKLY_SUBMISSIONS.length - 1 ? ' pg-current' : ''}`}
                  style={{ height: `${(v / max) * 100}%` }}
                />
                <span className="pg-column-label">W{i + 1}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Faculty workload" note="Batch progress and reviews waiting on each faculty member." wide>
          <div className="pg-table-wrap">
            <table className="pg-table">
              <thead>
                <tr>
                  <th>Faculty</th>
                  <th>Batches</th>
                  <th>Students</th>
                  <th>Average batch progress</th>
                  <th>Reviews waiting</th>
                </tr>
              </thead>
              <tbody>
                {FACULTY.map((f) => (
                  <tr key={f.name}>
                    <td>{f.name}</td>
                    <td>{f.batches}</td>
                    <td>{f.students}</td>
                    <td>
                      <div className="pg-cell-bar">
                        <Bar value={f.avg} tone={toneForPct(f.avg)} label={`${f.name} average progress`} />
                        <span>{f.avg}%</span>
                      </div>
                    </td>
                    <td>{f.pending > 8 ? <Pill tone="warn">{f.pending} waiting</Pill> : f.pending}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>
      </div>
    </>
  )
}

const FacultyView = () => {
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('progress')

  const rows = useMemo(() => {
    const withStatus = BATCH_STUDENTS.map((s) => ({ ...s, status: statusOf(s) }))
    const filtered = filter === 'risk' ? withStatus.filter((s) => s.status.tone === 'risk' || s.status.tone === 'warn') : withStatus
    return [...filtered].sort((a, b) =>
      sort === 'name' ? a.name.localeCompare(b.name) : sort === 'active' ? b.lastActive - a.lastActive : a.progress - b.progress
    )
  }, [filter, sort])

  const avg = Math.round(BATCH_STUDENTS.reduce((t, s) => t + s.progress, 0) / BATCH_STUDENTS.length)
  const needAttention = BATCH_STUDENTS.filter((s) => ['risk', 'warn'].includes(statusOf(s).tone)).length

  return (
    <>
      <div className="pg-figures">
        <Figure value={BATCH_STUDENTS.length} label="Students in Batch B-07" />
        <Figure value={`${avg}%`} label="Batch average progress" />
        <Figure value={needAttention} label="Need attention" tone="risk" />
        <Figure value={REVIEW_QUEUE.length} label="Reviews waiting" />
      </div>

      <div className="pg-grid">
        <Panel title="Students" note="Sorted by lowest progress first so the ones who need you appear at the top." wide>
          <div className="pg-controls">
            <div className="pg-seg" role="group" aria-label="Filter students">
              <button className={filter === 'all' ? 'on' : ''} onClick={() => setFilter('all')}>
                All students
              </button>
              <button className={filter === 'risk' ? 'on' : ''} onClick={() => setFilter('risk')}>
                Needs attention
              </button>
            </div>
            <label className="pg-select">
              Sort by
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="progress">Lowest progress</option>
                <option value="active">Longest inactive</option>
                <option value="name">Name</option>
              </select>
            </label>
          </div>
          <div className="pg-table-wrap">
            <table className="pg-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Progress</th>
                  <th>Last active</th>
                  <th>Pending work</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((s) => (
                  <tr key={s.id}>
                    <td>{s.name}</td>
                    <td>
                      <div className="pg-cell-bar">
                        <Bar value={s.progress} tone={s.status.tone} label={`${s.name} progress`} />
                        <span>{s.progress}%</span>
                      </div>
                    </td>
                    <td>{s.lastActive === 0 ? 'Today' : `${s.lastActive} days ago`}</td>
                    <td>{s.pending || 'None'}</td>
                    <td>
                      <Pill tone={s.status.tone}>{s.status.label}</Pill>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="pg-muted">
                      Nobody matches this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Waiting for your review" note="Oldest submissions first.">
          <ul className="pg-list">
            {REVIEW_QUEUE.map((r) => (
              <li key={r.student + r.task}>
                <div>
                  <strong>{r.task}</strong>
                  <span className="pg-muted">{r.student}</span>
                </div>
                <Pill tone={r.due.includes('overdue') ? 'risk' : 'warn'}>{r.due}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Where the batch stands" note="Number of students in each progress range.">
          {[
            ['90% and above', BATCH_STUDENTS.filter((s) => s.progress >= 90).length, 'done'],
            ['60% to 89%', BATCH_STUDENTS.filter((s) => s.progress >= 60 && s.progress < 90).length, 'ok'],
            ['35% to 59%', BATCH_STUDENTS.filter((s) => s.progress >= 35 && s.progress < 60).length, 'warn'],
            ['Below 35%', BATCH_STUDENTS.filter((s) => s.progress < 35).length, 'risk'],
          ].map(([label, n, tone]) => (
            <div key={label} className="pg-dist">
              <span>{label}</span>
              <Bar value={(n / BATCH_STUDENTS.length) * 100} tone={tone} label={label} />
              <span>{n}</span>
            </div>
          ))}
        </Panel>
      </div>
    </>
  )
}

const StudentView = () => {
  const totalDone = MY_MODULES.reduce((t, m) => t + m.done, 0)
  const total = MY_MODULES.reduce((t, m) => t + m.total, 0)
  const overall = Math.round((totalDone / total) * 100)
  const current = MY_MODULES.find((m) => m.done > 0 && m.done < m.total)

  return (
    <>
      <div className="pg-figures">
        <Figure value={`${overall}%`} label="Overall progress" />
        <Figure value={`${totalDone} of ${total}`} label="Lessons completed" />
        <Figure value="9 days" label="Current streak" />
        <Figure value="#3 of 8" label="Rank in your batch" />
      </div>

      <div className="pg-grid">
        <Panel
          title="Your courses"
          note={current ? `You are partway through ${current.name}. Pick it up where you left off.` : undefined}
          wide
        >
          <ol className="pg-track">
            {MY_MODULES.map((m) => {
              const pct = Math.round((m.done / m.total) * 100)
              const state = pct === 100 ? 'Completed' : pct === 0 ? 'Not started' : 'In progress'
              return (
                <li key={m.name} className={pct === 100 ? 'is-done' : pct > 0 ? 'is-now' : ''}>
                  <span className="pg-node" aria-hidden="true" />
                  <div className="pg-track-body">
                    <div className="pg-row-top">
                      <strong>{m.name}</strong>
                      <span className="pg-muted">
                        {m.done} of {m.total} lessons · {state}
                      </span>
                    </div>
                    <Bar value={pct} tone={pct === 100 ? 'done' : 'ok'} label={`${m.name} progress`} />
                  </div>
                </li>
              )
            })}
          </ol>
        </Panel>

        <Panel title="Coming up" note="Submit before the deadline to keep your streak.">
          <ul className="pg-list">
            {MY_DEADLINES.map((d) => (
              <li key={d.task}>
                <div>
                  <strong>{d.task}</strong>
                  <span className="pg-muted">{d.course}</span>
                </div>
                <Pill tone={d.due === 'Tomorrow' ? 'warn' : 'ok'}>{d.due}</Pill>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Latest feedback">
          <blockquote className="pg-quote">
            <p>{MY_FEEDBACK.text}</p>
            <footer>
              {MY_FEEDBACK.from}, {MY_FEEDBACK.when}
            </footer>
          </blockquote>
        </Panel>

        <Panel title="Your last 12 weeks" note="Each square is a day. Darker means more lessons and tasks finished." wide>
          <div className="pg-heat" role="img" aria-label="Activity heatmap for the last 12 weeks">
            {HEAT.map((lvl, i) => (
              <span key={i} className={`pg-heat-cell lvl-${lvl}`} />
            ))}
          </div>
        </Panel>
      </div>
    </>
  )
}

/* ------------------------------- shell ------------------------------ */

const HEADINGS = {
  admin: { title: 'Programme progress', sub: 'All courses, batches and faculty' },
  faculty: { title: 'Batch B-07 progress', sub: 'Spring Boot and React track' },
  student: { title: 'Welcome back, Aarav', sub: 'Batch B-07' },
}

/**
 * Pass `role` ("admin" | "faculty" | "student") from your auth state.
 * Without it, a role switcher is shown so you can preview all three views.
 */
const Progress = ({ role: roleProp }) => {
  const [demoRole, setDemoRole] = useState('admin')
  const role = roleProp || demoRole
  const head = HEADINGS[role]

  return (
    <div className="pg">
      <style>{CSS}</style>

      <header className="pg-top">
        <div>
          <h1>{head.title}</h1>
          <p className="pg-muted">{head.sub}</p>
        </div>
        {!roleProp && (
          <div className="pg-seg" role="tablist" aria-label="Preview as">
            {ROLES.map((r) => (
              <button
                key={r.key}
                role="tab"
                aria-selected={role === r.key}
                className={role === r.key ? 'on' : ''}
                onClick={() => setDemoRole(r.key)}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main>
        {role === 'admin' && <AdminView />}
        {role === 'faculty' && <FacultyView />}
        {role === 'student' && <StudentView />}
      </main>
    </div>
  )
}

export default Progress

/* ------------------------------- styles ----------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700;800&display=swap');

.pg {
  --paper: #eef1f6;
  --card: #ffffff;
  --ink: #0f1b33;
  --muted: #5b6678;
  --rule: #d3d9e4;
  --blue: #2742e6;
  --done: #0e8f5b;
  --ok: #2742e6;
  --warn: #c77700;
  --risk: #c9302c;
  font-family: 'Schibsted Grotesk', system-ui, -apple-system, 'Segoe UI', sans-serif;
  color: var(--ink);
  background: var(--paper);
  min-height: 100vh;
  padding: clamp(16px, 3vw, 40px);
  box-sizing: border-box;
  line-height: 1.45;
}
.pg *, .pg *::before, .pg *::after { box-sizing: border-box; }
.pg h1, .pg h2, .pg p, .pg ul, .pg ol, .pg blockquote { margin: 0; padding: 0; }
.pg ul, .pg ol { list-style: none; }
.pg button, .pg select { font: inherit; color: inherit; }
.pg :focus-visible { outline: 3px solid var(--blue); outline-offset: 2px; }

.pg-muted { color: var(--muted); font-size: 0.875rem; }

.pg-top {
  display: flex; flex-wrap: wrap; gap: 16px;
  align-items: flex-end; justify-content: space-between;
  max-width: 1180px; margin: 0 auto 28px;
}
.pg-top h1 { font-size: clamp(1.75rem, 3vw, 2.5rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
.pg main { max-width: 1180px; margin: 0 auto; }

.pg-seg { display: inline-flex; border: 1.5px solid var(--ink); border-radius: 6px; overflow: hidden; background: var(--card); }
.pg-seg button { border: 0; background: transparent; padding: 8px 16px; cursor: pointer; font-weight: 500; }
.pg-seg button + button { border-left: 1.5px solid var(--ink); }
.pg-seg button.on { background: var(--ink); color: #fff; }

/* headline figures: one ruled strip, not separate cards */
.pg-figures {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  border-top: 2px solid var(--ink); border-bottom: 1px solid var(--rule);
  margin-bottom: 28px; background: var(--card);
}
.pg-figure { padding: 18px 20px; display: flex; flex-direction: column; gap: 2px; }
.pg-figure + .pg-figure { border-left: 1px solid var(--rule); }
.pg-figure strong { font-size: clamp(1.75rem, 3vw, 2.4rem); font-weight: 800; letter-spacing: -0.02em; line-height: 1.1; }
.pg-figure span { color: var(--muted); font-size: 0.875rem; }
.pg-figure-risk strong { color: var(--risk); }

.pg-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
.pg-panel { background: var(--card); border: 1px solid var(--rule); border-radius: 4px; padding: 22px; min-width: 0; }
.pg-wide { grid-column: 1 / -1; }
.pg-panel-head { margin-bottom: 18px; }
.pg-panel-head h2 { font-size: 1.125rem; font-weight: 700; letter-spacing: -0.01em; }
.pg-panel-head p { color: var(--muted); font-size: 0.875rem; margin-top: 2px; max-width: 60ch; }

/* bars */
.pg-bar { height: 8px; background: #e3e8f1; border-radius: 2px; overflow: hidden; width: 100%; }
.pg-bar-fill { display: block; height: 100%; border-radius: 2px; transition: width 0.4s ease; }
.pg-ok { background: var(--ok); }
.pg-done { background: var(--done); }
.pg-warn { background: var(--warn); }
.pg-risk { background: var(--risk); }

.pg-rows { display: grid; gap: 16px; }
.pg-row-top { display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }

/* weekly columns */
.pg-columns { display: flex; align-items: stretch; gap: 10px; height: 200px; padding-top: 4px; }
.pg-column { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 4px; min-width: 0; }
.pg-column-bar { width: 100%; background: #b8c3ee; border-radius: 2px 2px 0 0; display: block; }
.pg-column-bar.pg-current { background: var(--blue); }
.pg-column-val { font-size: 0.75rem; color: var(--muted); }
.pg-column-label { font-size: 0.75rem; color: var(--muted); }
.pg-column { position: relative; }
.pg-column-bar { order: 2; }
.pg-column-val { order: 1; }
.pg-column-label { order: 3; }

/* tables */
.pg-table-wrap { overflow-x: auto; }
.pg-table { width: 100%; border-collapse: collapse; min-width: 640px; }
.pg-table th { text-align: left; font-size: 0.8125rem; font-weight: 500; color: var(--muted); padding: 8px 12px 8px 0; border-bottom: 1.5px solid var(--ink); }
.pg-table td { padding: 12px 12px 12px 0; border-bottom: 1px solid var(--rule); vertical-align: middle; }
.pg-table tr:last-child td { border-bottom: 0; }
.pg-cell-bar { display: flex; align-items: center; gap: 10px; min-width: 180px; }
.pg-cell-bar span { font-variant-numeric: tabular-nums; width: 3ch; text-align: right; font-size: 0.875rem; }

.pg-pill { display: inline-block; padding: 2px 10px; border-radius: 999px; font-size: 0.8125rem; font-weight: 500; white-space: nowrap; border: 1.5px solid currentColor; }
.pg-pill-done { color: var(--done); }
.pg-pill-ok { color: var(--ok); }
.pg-pill-warn { color: var(--warn); }
.pg-pill-risk { color: var(--risk); }

/* faculty controls */
.pg-controls { display: flex; flex-wrap: wrap; gap: 12px; justify-content: space-between; align-items: center; margin-bottom: 14px; }
.pg-select { display: inline-flex; align-items: center; gap: 8px; color: var(--muted); font-size: 0.875rem; }
.pg-select select { border: 1.5px solid var(--ink); border-radius: 6px; padding: 6px 10px; background: var(--card); color: var(--ink); }

.pg-list li { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid var(--rule); }
.pg-list li:last-child { border-bottom: 0; padding-bottom: 0; }
.pg-list li:first-child { padding-top: 0; }
.pg-list li > div { display: flex; flex-direction: column; min-width: 0; }

.pg-dist { display: grid; grid-template-columns: 110px 1fr 2ch; gap: 12px; align-items: center; padding: 8px 0; font-size: 0.9rem; }
.pg-dist span:last-child { text-align: right; font-variant-numeric: tabular-nums; }

/* student course track: the one distinctive element */
.pg-track { position: relative; display: grid; gap: 22px; padding-left: 34px; }
.pg-track::before { content: ''; position: absolute; left: 9px; top: 8px; bottom: 8px; width: 2px; background: var(--rule); }
.pg-track li { position: relative; }
.pg-node { position: absolute; left: -34px; top: 2px; width: 20px; height: 20px; border-radius: 50%; background: var(--card); border: 2px solid var(--rule); }
.is-done .pg-node { background: var(--done); border-color: var(--done); }
.is-now .pg-node { border-color: var(--blue); box-shadow: 0 0 0 4px rgba(39, 66, 230, 0.18); background: var(--blue); }
.pg-track-body { min-width: 0; }

.pg-quote p { font-size: 1.0625rem; line-height: 1.5; max-width: 52ch; }
.pg-quote footer { margin-top: 12px; color: var(--muted); font-size: 0.875rem; }

/* heatmap: 7 rows, 12 columns, filled column by column */
.pg-heat { display: grid; grid-template-rows: repeat(7, 1fr); grid-auto-flow: column; grid-auto-columns: minmax(10px, 28px); gap: 4px; width: max-content; max-width: 100%; overflow-x: auto; padding-bottom: 4px; }
.pg-heat-cell { aspect-ratio: 1; border-radius: 3px; min-width: 10px; }
.lvl-0 { background: #e3e8f1; }
.lvl-1 { background: #b8c3ee; }
.lvl-2 { background: #6679e8; }
.lvl-3 { background: #2742e6; }

@media (max-width: 820px) {
  .pg-grid { grid-template-columns: minmax(0, 1fr); }
  .pg-figure + .pg-figure { border-left: 0; border-top: 1px solid var(--rule); }
  .pg-dist { grid-template-columns: 96px 1fr 2ch; }
}
@media (prefers-reduced-motion: reduce) {
  .pg-bar-fill { transition: none; }
}
`