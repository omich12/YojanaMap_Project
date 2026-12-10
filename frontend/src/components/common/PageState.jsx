import { Link } from 'react-router-dom'
import { Loader2 } from 'lucide-react'

export function LoadingState({ text = 'Loading...' }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center gap-3 text-gray-500">
      <Loader2 size={20} className="animate-spin text-[#6B9A38]" />
      <span className="text-sm">{text}</span>
    </div>
  )
}

export function MessageState({ title, text, linkTo, linkText }) {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <h1 className="text-3xl font-bold">{title}</h1>
      {text && <p className="mt-3 text-gray-600">{text}</p>}
      {linkTo && (
        <Link
          to={linkTo}
          className="mt-5 inline-block font-medium text-[#3D5A1E] hover:text-[#6B9A38]"
        >
          {linkText}
        </Link>
      )}
    </div>
  )
}
