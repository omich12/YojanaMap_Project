/*
  API SERVICE LAYER
  -----------------
  Every page gets its data ONLY through the functions in this file.

  Two modes, chosen by frontend/.env (see .env.example):
  - REAL:  VITE_API_URL is set  ->  fetch() calls to the Express backend
  - MOCK:  VITE_API_URL is empty, or VITE_USE_MOCK=true  ->  mockApi.js
           (local data + localStorage, no backend needed)

  The endpoints, request bodies and response shapes are written down in
  API_CONTRACT.md at the repo root. The backend must match that file.

  Auth: login/register return { token, user }. The token is kept in
  localStorage and sent as "Authorization: Bearer <token>".
*/

import * as mock from './mockApi'

const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
const USE_MOCK = !API_URL || import.meta.env.VITE_USE_MOCK === 'true'
const TOKEN_KEY = 'yojanamap_token'

if (import.meta.env.DEV) {
  console.info(`[api] mode: ${USE_MOCK ? 'MOCK (local data)' : `REAL -> ${API_URL}`}`)
}

// Token helpers --------------------------------------------------------------

function getToken() {
  try {
    return localStorage.getItem(TOKEN_KEY)
  } catch {
    return null
  }
}

function setToken(token) {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token)
    else localStorage.removeItem(TOKEN_KEY)
  } catch {
    // storage blocked: user just won't stay logged in after refresh
  }
}

// One place for every request ------------------------------------------------

async function request(path, { method = 'GET', body } = {}) {
  const headers = {}
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  if (body !== undefined) headers['Content-Type'] = 'application/json'

  let response
  try {
    response = await fetch(`${API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    })
  } catch {
    throw new Error('Cannot reach the server. Is the backend running?')
  }

  const data = await response.json().catch(() => null)

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`)
    error.status = response.status
    throw error
  }
  return data
}

// 404 means "not found" for careers/roadmaps; the pages expect null for that.
async function orNull(promise) {
  try {
    return await promise
  } catch (error) {
    if (error.status === 404) return null
    throw error
  }
}

// Real implementation --------------------------------------------------------

const http = {
  // GET /api/careers
  getCareers: () => request('/careers'),

  // GET /api/careers/:slug
  getCareer: (slug) => orNull(request(`/careers/${encodeURIComponent(slug)}`)),

  // GET /api/careers/:slug/roadmap
  getRoadmap: (slug) =>
    orNull(request(`/careers/${encodeURIComponent(slug)}/roadmap`)),

  // POST /api/auth/register  { name, email, password, stage } -> { token, user }
  async register(details) {
    const { token, user } = await request('/auth/register', {
      method: 'POST',
      body: details,
    })
    setToken(token)
    return user
  },

  // POST /api/auth/login  { email, password } -> { token, user }
  async login(details) {
    const { token, user } = await request('/auth/login', {
      method: 'POST',
      body: details,
    })
    setToken(token)
    return user
  },

  // JWTs are stateless: logging out just forgets the token.
  async logout() {
    setToken(null)
  },

  // GET /api/auth/me -> user. A bad/expired token counts as logged out.
  async getCurrentUser() {
    if (!getToken()) return null
    try {
      return await request('/auth/me')
    } catch (error) {
      if (error.status === 401) {
        setToken(null)
        return null
      }
      throw error
    }
  },

  // GET /api/progress -> { 'frontend-developer': ['fe-html-css', ...] }
  async getAllProgress() {
    if (!getToken()) return {}
    return request('/progress')
  },

  // GET /api/progress/:slug -> ['fe-html-css', ...]
  async getProgress(slug) {
    if (!getToken()) return []
    return request(`/progress/${encodeURIComponent(slug)}`)
  },

  // PUT /api/progress/:slug  { completedSkills } -> ['fe-html-css', ...]
  saveProgress: (slug, completedSkills) =>
    request(`/progress/${encodeURIComponent(slug)}`, {
      method: 'PUT',
      body: { completedSkills },
    }),

  // GET /api/bookmarks -> ['data-analyst', ...]
  async getBookmarks() {
    if (!getToken()) return []
    return request('/bookmarks')
  },

  // POST /api/bookmarks/:slug (adds, or removes if already saved) -> [slugs]
  toggleBookmark: (slug) =>
    request(`/bookmarks/${encodeURIComponent(slug)}`, { method: 'POST' }),
}

// Exports: pages import these names and never know which mode is on ----------

const impl = USE_MOCK ? mock : http

export const getCareers = impl.getCareers
export const getCareer = impl.getCareer
export const getRoadmap = impl.getRoadmap
export const register = impl.register
export const login = impl.login
export const logout = impl.logout
export const getCurrentUser = impl.getCurrentUser
export const getAllProgress = impl.getAllProgress
export const getProgress = impl.getProgress
export const saveProgress = impl.saveProgress
export const getBookmarks = impl.getBookmarks
export const toggleBookmark = impl.toggleBookmark
