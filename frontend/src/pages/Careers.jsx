import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

import CareerCard from '../components/careers/CareerCard'
import CareerFilter from '../components/careers/CareerFilter'
import { LoadingState, MessageState } from '../components/common/PageState'
import { categories } from '../data/careers'
import { useFetch } from '../hooks/useFetch'
import { getCareers } from '../services/api'

function Careers() {
  const { data: careers, loading, error } = useFetch(getCareers)

  // ?category=Data in the URL pre-selects a category (used by the home page)
  const [searchParams, setSearchParams] = useSearchParams()
  const category = searchParams.get('category') || 'All'
  const [search, setSearch] = useState('')

  function changeCategory(value) {
    if (value === 'All') {
      setSearchParams({})
    } else {
      setSearchParams({ category: value })
    }
  }

  if (loading) return <LoadingState text="Loading careers..." />
  if (error) {
    return <MessageState title="Could not load careers" text="Please refresh the page." />
  }

  const query = search.trim().toLowerCase()

  const filteredCareers = careers.filter((career) => {
    const matchesSearch =
      !query ||
      career.title.toLowerCase().includes(query) ||
      career.description.toLowerCase().includes(query) ||
      career.skills.some((skill) => skill.toLowerCase().includes(query))

    const matchesCategory = category === 'All' || career.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <div className="bg-white">
      <section className="bg-[#EFF5E6]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#6B9A38]">
            Career Explorer
          </p>
          <h1 className="mt-2 text-4xl font-bold text-[#2C2C2A]">
            Explore career paths
          </h1>
          <p className="mt-4 max-w-2xl leading-7 text-gray-600">
            Discover career options, understand the skills they require,
            and find a structured path to start learning.
          </p>

          <div className="mt-8">
            <CareerFilter
              search={search}
              onSearchChange={setSearch}
              category={category}
              onCategoryChange={changeCategory}
              categories={categories}
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm text-gray-500">
            {filteredCareers.length} career path
            {filteredCareers.length === 1 ? '' : 's'} found
          </p>

          {filteredCareers.length > 0 ? (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCareers.map((career) => (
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
          ) : (
            <div className="mt-12 rounded-xl bg-gray-50 p-10 text-center">
              <h2 className="font-semibold">No careers found</h2>
              <p className="mt-2 text-sm text-gray-500">
                Try another search or category.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Careers
