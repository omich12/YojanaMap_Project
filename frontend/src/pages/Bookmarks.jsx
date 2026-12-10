import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

import CareerCard from '../components/careers/CareerCard'
import { LoadingState } from '../components/common/PageState'
import { useFetch } from '../hooks/useFetch'
import { getBookmarks, getCareers } from '../services/api'

async function loadBookmarkedCareers() {
  const [careers, bookmarks] = await Promise.all([getCareers(), getBookmarks()])
  return careers.filter((career) => bookmarks.includes(career.slug))
}

function Bookmarks() {
  const { data: careers, loading } = useFetch(loadBookmarkedCareers)

  if (loading) return <LoadingState />

  return (
    <div className="min-h-[80vh] bg-[#F8FAF5]">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-wide text-[#6B9A38]">
          Saved
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">Your saved careers</h1>

        {careers.length === 0 ? (
          <div className="mt-10 rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center">
            <p className="text-gray-600">You haven't saved any careers yet.</p>
            <Link
              to="/careers"
              className="mt-4 inline-flex items-center gap-2 font-semibold text-[#3D5A1E]"
            >
              Explore careers
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {careers.map((career) => (
              <CareerCard
                key={career.slug}
                title={career.title}
                description={career.description}
                category={career.category}
                duration={career.duration}
                slug={career.slug}
                hasRoadmap={career.hasRoadmap}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Bookmarks
