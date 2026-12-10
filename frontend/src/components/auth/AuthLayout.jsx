import { Link } from 'react-router-dom'

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="flex min-h-[80vh] items-center justify-center bg-[#EFF5E6] px-6 py-16">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm ring-1 ring-[#C8E6A0]">
        <Link to="/" className="text-xl font-bold text-[#3D5A1E]">
          Yojana<span className="text-[#F07B5A]">Map</span>
        </Link>
        <h1 className="mt-6 text-2xl font-bold text-[#2C2C2A]">{title}</h1>
        <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
        <div className="mt-8">{children}</div>
        <p className="mt-6 text-center text-sm text-gray-600">{footer}</p>
      </div>
    </div>
  )
}

export function Field({ label, ...inputProps }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-[#2C2C2A]">{label}</span>
      <input
        {...inputProps}
        className="mt-2 w-full rounded-lg border border-gray-200 px-4 py-3 outline-none transition focus:border-[#6B9A38]"
      />
    </label>
  )
}

export function FormError({ message }) {
  if (!message) return null
  return (
    <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{message}</p>
  )
}

export function SubmitButton({ busy, children }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="w-full rounded-lg bg-[#3D5A1E] px-5 py-3 font-medium text-white transition hover:bg-[#6B9A38] disabled:opacity-60"
    >
      {busy ? 'Please wait...' : children}
    </button>
  )
}
