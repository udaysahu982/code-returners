import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import useBasePath from '../.././hooks/useBasePath'
// Change this path to wherever CourseCard.jsx is in your project
import CourseCard from '../../features/courses/CourseCard'

const API = 'http://localhost:8080/api/courses/viewAllCourses'

const SearchOverlay = ({ onClose }) => {
  const [courses, setCourses] = useState([])
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('loading')

  const base = useBasePath()
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()

    axios
      .get(API, { signal: controller.signal })
      .then((res) => {
        setCourses(Array.isArray(res.data) ? res.data : [])
        setStatus('ready')
      })
      .catch((err) => {
        if (!axios.isCancel(err)) setStatus('error')
      })

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const text = query.trim().toLowerCase()
  const results = courses.filter((c) =>
    Object.values(c).some(
      (v) => typeof v === 'string' && v.toLowerCase().includes(text)
    )
  )

  const openCourse = (id) => {
    onClose()
    navigate(`${base}/viewCourse/${id}`)
  }

  const message =
    status === 'loading' ? 'Loading courses…'
    : status === 'error' ? 'Couldn’t load courses. Close and try again.'
    : results.length === 0 ? 'No courses match your search.'
    : null

  return createPortal(
    // Clicking the blurred area also closes the search
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search courses"
        className="w-full max-w-5xl rounded-2xl bg-white p-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3">
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses..."
            aria-label="Search courses"
            className="w-full rounded-full border border-gray-300 px-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <button onClick={onClose} className="font-medium text-gray-600 hover:text-blue-600">
            Cancel
          </button>
        </div>

        {message ? (
          <p className="py-8 text-center text-slate-500">{message}</p>
        ) : (
          <div className="mt-4 grid max-h-[60vh] grid-cols-1 gap-4 overflow-y-auto p-1 md:grid-cols-2 lg:grid-cols-3">
            {results.map((c) => (
              <CourseCard key={c.id} e={c} onClick={() => openCourse(c.id)} />
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

const Searchbar = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden sm:block w-44 lg:w-56 px-4 py-2.5 rounded-full border border-gray-300 text-left text-gray-400 hover:border-blue-500"
      >
        Search courses...
      </button>

      {open && <SearchOverlay onClose={() => setOpen(false)} />}
    </>
  )
}

export default Searchbar
