# YojanaMap API contract

The frontend (`frontend/src/services/api.js`) is already written against this.
If the backend differs from this file, change **this file first** and tell the team, then change the code.

Base URL: `http://localhost:5000/api` (frontend reads it from `VITE_API_URL`).

## General rules

- JSON in, JSON out.
- **Errors:** any non-2xx response has the body `{ "message": "..." }`. The frontend shows `message` to the user as is, so write it for a student to read.
- **Auth:** protected routes need `Authorization: Bearer <jwt>`. Missing, bad or expired token: `401`.
- **IDs:** the frontend never uses MongoDB `_id`. It uses `slug` for careers and skill-id **strings** (e.g. `fe-html-css`) for progress. Do not convert skill ids to ObjectIds.
- **CORS:** allow the Vite dev origin `http://localhost:5173`.

## Endpoints

| Method | Path | Auth | Body | Success response |
|---|---|---|---|---|
| GET | `/careers` | no | none | `200` array of careers **without** `roadmap`, each with `hasRoadmap: true/false` |
| GET | `/careers/:slug` | no | none | `200` one career (no `roadmap`) with `hasRoadmap`, or `404` |
| GET | `/careers/:slug/roadmap` | no | none | `200` the roadmap object (`{ title, description, sections: [...] }`), or `404` if the career has none |
| POST | `/auth/register` | no | `{ name, email, password, stage }` | `201 { token, user }` |
| POST | `/auth/login` | no | `{ email, password }` | `200 { token, user }` |
| GET | `/auth/me` | yes | none | `200 user` |
| GET | `/progress` | yes | none | `200 { "frontend-developer": ["fe-html-css", ...], ... }` (an empty object `{}` when nothing is saved) |
| GET | `/progress/:slug` | yes | none | `200 ["fe-html-css", ...]` (an empty array `[]` when nothing is saved) |
| PUT | `/progress/:slug` | yes | `{ completedSkills: [...] }` | `200` the saved array. **Replaces** the list. |
| GET | `/bookmarks` | yes | none | `200 ["data-analyst", ...]` |
| POST | `/bookmarks/:slug` | yes | none | `200` full bookmark array after the change. **Toggles:** adds the slug, or removes it if it is already there. `404` if the career does not exist. |

`user` is always exactly `{ id, name, email, stage }`, where `id` = `_id` as a string.
**Never** send the password hash.

### Validation and error messages the UI expects

- register: name, email and password are required (`400`); password must be at least 6 characters (`400`); email is stored trimmed and lowercased; duplicate email gives `409 "An account with this email already exists."`
- login: wrong email **or** wrong password gives the same `401 "Incorrect email or password."`. Do not reveal which one was wrong.
- `stage` may be `null`.

## Suggested Mongoose shapes

These mirror the mock data, so the frontend needs no reshaping.

**Career**: every field in `frontend/src/data/careers.js` (`title, slug (unique), category, duration, level, workStyle, opportunity, description, overview, skills, matchWeights, nepalMarket, popular, comingSoon?`) plus
`roadmap`, which holds the matching object from `frontend/src/data/roadmaps.js` (or nothing). For list/detail responses: `.select('-roadmap')` and add `hasRoadmap`.

**User**
```js
{
  name: String,
  email: { type: String, unique: true, lowercase: true, trim: true },
  passwordHash: String,                                // bcrypt
  stage: { type: String, default: null },
  role: { type: String, enum: ['student', 'admin'], default: 'student' }, // for the later admin panel
  progress: { type: Map, of: [String], default: {} },   // slug -> skill ids
  bookmarks: { type: [String], default: [] },           // career slugs
}
```
A `Map` serialises to the exact `{ slug: [...] }` object that `GET /progress` returns.

## Backend environment (`backend/.env`, never committed)

```
PORT=5000
MONGODB_URI=            # Atlas URI, or mongodb://127.0.0.1:27017/yojanamap for local
JWT_SECRET=             # long random string
CLIENT_ORIGIN=http://localhost:5173
DEMO_USER_PASSWORD=     # used by the seed script; not stored in git
```
Commit a `backend/.env.example` with the same keys and empty values.

## Seed script (`npm run seed` in /backend)

1. Import `careers` and `roadmaps` from `../frontend/src/data/`. There is **one source of truth**: do not copy the data into the backend.
2. Upsert each career by `slug`, attaching `roadmap: roadmaps[slug]` when one exists.
3. Upsert a demo user: `demo@yojanamap.com`, name `Demo Student`, password from `DEMO_USER_PASSWORD`, with progress on a few Frontend Developer skills and one bookmark, so the dashboard isn't empty in the demo.
4. Safe to run again (upserts, no duplicates). Running it against Atlas, then against local, gives both databases the same data.
