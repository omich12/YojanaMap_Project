import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, Compass, Route } from 'lucide-react'

import { LoadingState } from '../components/common/PageState'
import { useAuth } from '../context/AuthContext'
import { useFetch } from '../hooks/useFetch'
import {
  getAllProgress,
  getBookmarks,
  getCareers,
  getRoadmap,
} from '../services/api'

async function loadDashboard() {
  const [careers, progress, bookmarks] = await Promise.all([
    getCareers(),
    getAllProgress(),
    getBookmarks(),
  ])

  // Roadmaps the user has started, with their percentage
  const started = await Promise.all(
    Object.entries(progress)
      .filter(([, completed]) => completed.length > 0)
      .map(async ([slug, completed]) => {
        const roadmap = await getRoadmap(slug)
        const career = careers.find((item) => item.slug === slug)
        if (!roadmap || !career) return null
        const total = roadmap.sections.flatMap((section) => section.skills).length
        return {
          slug,
          title: career.title,
          completed: completed.length,
          total,
          percent: Math.round((completed.length / total) * 100),
        }
      })
  )

  return {
    started: started.filter(Boolean),
    bookmarked: careers.filter((career) => bookmarks.includes(career.slug)),
  }
}

function Dashboard() {
  const { user } = useAuth()
  const { data, loading } = useFetch(loadDashboard, [user?.id])

  if (loading) return <LoadingState text="Loading your dashboard..." />

  const { started, bookmarked } = data
  const firstName = user.name.split(' ')[0]

  return (
    <div className="min-h-[80vh] bg-[#F8FAF5]">
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6B9A38]">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-bold md:text-4xl">
            Namaste, {firstName}
          </h1>
          <p className="mt-3 text-gray-600">
            Here's where you are on your learning journey.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Stat icon={Route} label="Roadmaps in progress" value={started.length} />
            <Stat icon={Bookmark} label="Saved careers" value={bookmarked.length} />
            <Stat
              icon={Compass}
              label="Skills completed"
              value={started.reduce((sum, item) => sum + item.completed, 0)}
            />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold">Continue learning</h2>

            {started.length === 0 ? (
              <EmptyCard
                text="You haven't started a roadmap yet. Not sure where to begin?"
                linkTo="/discover"
                linkText="Take the career quiz"
              />
            ) : (
              <div className="mt-5 space-y-4">
                {started.map((item) => (
                  <Link
                    key={item.slug}
                    to={`/roadmaps/${item.slug}`}
                    className="block rounded-xl border border-gray-200 bg-white p-5 transition hover:border-[#6B9A38] hover:shadow-sm"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold">{item.title}</h3>
                        <p className="mt-1 text-sm text-gray-500">
                          {item.completed} of {item.total} skills completed
                        </p>
                      </div>
                      <span className="text-lg font-bold text-[#3D5A1E]">
                        {item.percent}%
                      </span>
                    </div>
                    <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200">
                      <div
                        className="h-full rounded-full bg-[#6B9A38]"
                        style={{ width: `${item.percent}%` }}
                      ></div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Saved careers</h2>
              {bookmarked.length > 0 && (
                <Link to="/bookmarks" className="text-sm font-medium text-[#3D5A1E]">
                  View all
                </Link>
              )}
            </div>

            {bookmarked.length === 0 ? (
              <EmptyCard
                text="Save careers you're curious about to compare them later."
                linkTo="/careers"
                linkText="Explore careers"
              />
            ) : (
              <div className="mt-5 space-y-3">
                {bookmarked.slice(0, 4).map((career) => (
                  <Link
                    key={career.slug}
                    to={`/careers/${career.slug}`}
                    className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4 transition hover:border-[#6B9A38]"
                  >
                    <div>
                      <p className="font-medium">{career.title}</p>
                      <p className="text-xs text-gray-500">{career.category}</p>
                    </div>
                    <ArrowRight size={17} className="text-[#3D5A1E]" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-[#EFF5E6] p-5">
      <Icon size={20} className="text-[#3D5A1E]" />
      <p className="mt-3 text-2xl font-bold">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  )
}

function EmptyCard({ text, linkTo, linkText }) {
  return (
    <div className="mt-5 rounded-xl border border-dashed border-gray-300 bg-white p-6">
      <p className="text-sm text-gray-600">{text}</p>
      <Link
        to={linkTo}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#3D5A1E]"
      >
        {linkText}
        <ArrowRight size={16} />
      </Link>
    </div>
  )
}

export default Dashboard
