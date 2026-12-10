import { BookOpen, ExternalLink } from 'lucide-react'

function ResourceCard({ resource }) {
  const content = (
    <div className="flex gap-3">
      <div className="mt-1 text-[#3D5A1E]">
        <BookOpen size={18} />
      </div>

      <div className="flex-1">
        <div className="flex items-start justify-between gap-3">
          <h4 className="text-sm font-semibold">{resource.title}</h4>
          {resource.url && (
            <ExternalLink size={15} className="mt-0.5 shrink-0 text-gray-400" />
          )}
        </div>

        <p className="mt-1 text-xs text-gray-500">{resource.provider}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          <Badge text={resource.type} />
          <Badge text={resource.cost} />
          <Badge text={resource.language} />
        </div>
      </div>
    </div>
  )

  if (!resource.url) {
    return (
      <div className="rounded-lg border border-gray-200 p-4">{content}</div>
    )
  }

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block rounded-lg border border-gray-200 p-4 transition hover:border-[#6B9A38] hover:bg-[#F8FAF5]"
    >
      {content}
    </a>
  )
}

function Badge({ text }) {
  return (
    <span className="rounded-full bg-[#EFF5E6] px-2.5 py-1 text-xs text-[#3D5A1E]">
      {text}
    </span>
  )
}

export default ResourceCard
