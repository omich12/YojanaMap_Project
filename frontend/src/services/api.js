/*
  API SERVICE LAYER
  -----------------
  Every page gets its data ONLY through the functions in this file.

  RIGHT NOW: the functions read the local files in src/data and keep
  users / progress / bookmarks in the browser's localStorage, so the whole
  site works before the backend exists.

  WHEN THE BACKEND IS READY: replace the body of each function with a
  fetch() call to the Express API (the planned endpoint is written above
  each one). Pages do not need to change, because they already use these
  functions and already wait for them with async/await.

  Mock login is for building the UI only: it does NOT check passwords.
  Real password hashing (bcrypt) and JWT tokens will live in the backend.
*/

import { careers } from '../data/careers'
import { roadmaps } from '../data/roadmaps'

// Later: const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const USERS_KEY = 'yojanamap_users'
const SESSION_KEY = 'yojanamap_session'

// Small helpers --------------------------------------------------------------

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage full or blocked: ignore in the mock
  }
}

// Pretend network delay so loading states get tested now, not on demo day.
const wait = (ms = 150) => new Promise((resolve) => setTimeout(resolve, ms))

function withRoadmapFlag(career) {
  return { ...career, hasRoadmap: Boolean(roadmaps[career.slug]) }
}

// Careers --------------------------------------------------------------------

// GET /api/careers
export async function getCareers() {
  await wait()
  return careers.map(withRoadmapFlag)
}

// GET /api/careers/:slug
export async function getCareer(slug) {
  await wait()
  const career = careers.find((item) => item.slug === slug)
  return career ? withRoadmapFlag(career) : null
}

// GET /api/careers/:slug/roadmap
export async function getRoadmap(slug) {
  await wait()
  return roadmaps[slug] || null
}

// Auth -----------------------------------------------------------------------

function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, stage: user.stage }
}

// POST /api/auth/register  { name, email, password, stage }
export async function register({ name, email, password, stage }) {
  await wait()
  if (!name || !email || !password) {
    throw new Error('Please fill in all fields.')
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters.')
  }

  const users = read(USERS_KEY, [])
  const normalized = email.trim().toLowerCase()

  if (users.some((user) => user.email === normalized)) {
    throw new Error('An account with this email already exists.')
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: normalized,
    stage: stage || null,
    progress: {},
    bookmarks: [],
  }

  write(USERS_KEY, [...users, user])
  write(SESSION_KEY, user.id)
  return publicUser(user)
}

// POST /api/auth/login  { email, password }
export async function login({ email, password }) {
  await wait()
  if (!email || !password) {
    throw new Error('Please enter your email and password.')
  }
  const users = read(USERS_KEY, [])
  const user = users.find(
    (item) => item.email === email.trim().toLowerCase()
  )
  if (!user) {
    throw new Error('No account found with this email.')
  }
  write(SESSION_KEY, user.id)
  return publicUser(user)
}

// Later: just delete the stored JWT
export async function logout() {
  localStorage.removeItem(SESSION_KEY)
}

// GET /api/auth/me
export async function getCurrentUser() {
  const user = findSessionUser()
  return user ? publicUser(user) : null
}

function findSessionUser() {
  const id = read(SESSION_KEY, null)
  if (!id) return null
  return read(USERS_KEY, []).find((user) => user.id === id) || null
}

function updateSessionUser(change) {
  const users = read(USERS_KEY, [])
  const id = read(SESSION_KEY, null)
  const index = users.findIndex((user) => user.id === id)
  if (index === -1) {
    throw new Error('Please sign in first.')
  }
  users[index] = change(users[index])
  write(USERS_KEY, users)
  return users[index]
}

// Progress -------------------------------------------------------------------

// GET /api/progress  ->  { 'frontend-developer': ['fe-html-css', ...], ... }
export async function getAllProgress() {
  const user = findSessionUser()
  return user ? user.progress : {}
}

// GET /api/progress/:slug  ->  ['fe-html-css', ...]
export async function getProgress(slug) {
  const user = findSessionUser()
  return user?.progress[slug] || []
}

// PUT /api/progress/:slug  { completedSkills: [...] }
export async function saveProgress(slug, completedSkills) {
  const user = updateSessionUser((current) => ({
    ...current,
    progress: { ...current.progress, [slug]: completedSkills },
  }))
  return user.progress[slug]
}

// Bookmarks ------------------------------------------------------------------

// GET /api/bookmarks  ->  ['data-analyst', ...]
export async function getBookmarks() {
  const user = findSessionUser()
  return user ? user.bookmarks : []
}

// POST /api/bookmarks/:slug  (adds, or removes if already saved)
export async function toggleBookmark(slug) {
  const user = updateSessionUser((current) => ({
    ...current,
    bookmarks: current.bookmarks.includes(slug)
      ? current.bookmarks.filter((item) => item !== slug)
      : [...current.bookmarks, slug],
  }))
  return user.bookmarks
}
