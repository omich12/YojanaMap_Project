import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Briefcase,
  CheckCircle2,
  Clock,
  Gauge,
  MapPin,
} from 'lucide-react'

import { LoadingState, MessageState } from '../components/common/PageState'
import { useAuth } from '../context/AuthContext'
import { useFetch } from '../hooks/useFetch'
import { getBookmarks, getCareer, toggleBookmark } from '../services/api'

function CareerDetail() {
  const { slug } = useParams()
  const { data: career, loading } = useFetch(() => getCareer(slug), [slug])

  if (loading) return <LoadingState />

  if (!career) {
    return (
      <MessageState
        title="Career not found"
        linkTo="/careers"
        linkText="Back to careers"
      />
    )
  }

  return (
    <div className="bg-white">
      <section className="bg-[#EFF5E6]">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <Link
            to="/careers"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3D5A1E]"
          >
            <ArrowLeft size={17} />
            Back to careers
          </Link>

          <div className="mt-8 max-w-3xl">
            <span className="rounded-full bg-[#C8E6A0] px-3 py-1 text-sm font-medium text-[#3D5A1E]">
              {career.category}
            </span>

            <h1 className="mt-5 text-4xl font-bold text-[#2C2C2A] md:text-5xl">
              {career.title}
            </h1>

            <p className="mt-5 text-lg leading-8 text-gray-600">
              {career.description}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <RoadmapButton career={career} />
              <BookmarkButton slug={career.slug} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-100">
        <div className="mx-auto grid max-w-7xl gap-4 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          <InfoCard icon={Clock} label="Learning Time" value={career.duration} />
          <InfoCard icon={Gauge} label="Level" value={career.level} />
          <InfoCard icon={Briefcase} label="Work Style" value={career.workStyle} />
          <InfoCard icon={MapPin} label="Opportunities" value={career.opportunity} />
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold uppercase tracking-wide text-[#6B9A38]">
              Career Overview
            </p>
            <h2 className="mt-2 text-3xl font-bold">
              What does a {career.title} do?
            </h2>
            <p className="mt-5 max-w-3xl leading-8 text-gray-600">
              {career.overview}
            </p>

            <h2 className="mt-12 text-2xl font-bold">Skills you'll learn</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {career.skills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-3 rounded-lg border border-gray-200 p-4"
                >
                  <CheckCircle2 size={19} className="text-[#6B9A38]" />
                  <span className="text-sm font-medium">{skill}</span>
                </div>
              ))}
            </div>

            <NepalMarket market={career.nepalMarket} />
          </div>

          <div>
            <div className="sticky top-24 rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">Ready to start?</h3>
              <p className="mt-3 text-sm leading-6 text-gray-600">
                {career.hasRoadmap
                  ? 'Follow the structured roadmap and learn each skill step by step.'
                  : 'The step-by-step roadmap for this career is being prepared. Save it to come back later.'}
              </p>
              <div className="mt-6">
                <RoadmapButton career={career} fullWidth />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function RoadmapButton({ career, fullWidth }) {
  const width = fullWidth ? 'flex w-full justify-center' : 'inline-flex'

  if (!career.hasRoadmap) {
    return (
      <span
        className={`${width} items-center gap-2 rounded-lg bg-gray-200 px-6 py-3 font-medium text-gray-500`}
      >
        Roadmap coming soon
      </span>
    )
  }

  return (
    <Link
      to={`/roadmaps/${career.slug}`}
      className={`${width} items-center gap-2 rounded-lg bg-[#3D5A1E] px-6 py-3 font-medium text-white transition hover:bg-[#6B9A38]`}
    >
      Start Roadmap
      <ArrowRight size={18} />
    </Link>
  )
}

function BookmarkButton({ slug }) {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!user) return
    getBookmarks().then((list) => setSaved(list.includes(slug)))
  }, [user, slug])

  async function handleClick() {
    if (!user) {
      navigate('/login', { state: { from: `/careers/${slug}` } })
      return
    }
    const list = await toggleBookmark(slug)
    setSaved(list.includes(slug))
  }

  const Icon = user && saved ? BookmarkCheck : Bookmark

  return (
    <button
      onClick={handleClick}
      className="inline-flex items-center gap-2 rounded-lg border border-[#3D5A1E] bg-white px-6 py-3 font-medium text-[#3D5A1E] transition hover:bg-[#C8E6A0]"
    >
      <Icon size={18} />
      {user && saved ? 'Saved' : 'Save Career'}
    </button>
  )
}

/*
  Shows only after the team has filled in real numbers in careers.js
  (nepalMarket.listingsReviewed > 0). Nothing invented is ever shown.
*/
function NepalMarket({ market }) {
  if (!market || market.listingsReviewed === 0) return null

  return (
    <div className="mt-12 rounded-xl border border-[#C8E6A0] bg-[#F8FAF5] p-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-[#6B9A38]">
        Nepal Job Market
      </p>
      <h2 className="mt-2 text-2xl font-bold">What employers in Nepal ask for</h2>
      <p className="mt-2 text-sm text-gray-500">
        Based on {market.listingsReviewed} job listings reviewed
        {market.reviewedOn ? ` in ${market.reviewedOn}` : ''}
        {market.sources.length ? ` from ${market.sources.join(', ')}` : ''}.
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {market.salaryRange && (
          <Fact label="Salary range stated in listings" value={market.salaryRange} />
        )}
        {market.commonTitles.length > 0 && (
          <Fact label="Common job titles" value={market.commonTitles.join(', ')} />
        )}
      </div>

      {market.topSkills.length > 0 && (
        <div className="mt-6">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Most requested skills
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {market.topSkills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-white px-3 py-1.5 text-sm text-[#3D5A1E] ring-1 ring-[#C8E6A0]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      {market.notes && (
        <p className="mt-6 text-sm leading-6 text-gray-600">{market.notes}</p>
      )}
    </div>
  )
}

function Fact({ label, value }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="mt-1 font-semibold text-[#2C2C2A]">{value}</p>
    </div>
  )
}

function InfoCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl bg-[#F8FAF5] p-5">
      <Icon size={20} className="text-[#3D5A1E]" />
      <p className="mt-3 text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className="mt-1 font-semibold text-[#2C2C2A]">{value}</p>
    </div>
  )
}

export default CareerDetail
