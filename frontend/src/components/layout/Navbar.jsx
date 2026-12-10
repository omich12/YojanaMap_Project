import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Menu, X } from 'lucide-react'

import { useAuth } from '../../context/AuthContext'

const links = [
  { to: '/careers', label: 'Explore' },
  { to: '/discover', label: 'Discover' },
  { to: '/dashboard', label: 'Dashboard' },
]

function navClass({ isActive }) {
  return isActive
    ? 'text-sm font-semibold text-[#3D5A1E]'
    : 'text-sm font-medium hover:text-[#6B9A38]'
}

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  async function handleLogout() {
    await logout()
    setOpen(false)
    navigate('/')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold text-[#3D5A1E]">
          Yojana<span className="text-[#F07B5A]">Map</span>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {user ? (
            <div className="hidden items-center gap-4 md:flex">
              <NavLink to="/bookmarks" className={navClass}>
                Saved
              </NavLink>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#C8E6A0] text-sm font-semibold text-[#3D5A1E]">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-[#3D5A1E]"
              >
                <LogOut size={16} />
                Sign out
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden rounded-lg bg-[#3D5A1E] px-4 py-2 text-sm font-medium text-white hover:bg-[#6B9A38] md:inline-block"
            >
              Sign In
            </Link>
          )}

          {/* Mobile menu button */}
          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 hover:bg-gray-100 md:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="border-t border-gray-100 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={navClass}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
            {user ? (
              <>
                <NavLink
                  to="/bookmarks"
                  className={navClass}
                  onClick={() => setOpen(false)}
                >
                  Saved careers
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="text-left text-sm font-medium text-gray-600"
                >
                  Sign out ({user.name})
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[#3D5A1E] px-4 py-2 text-center text-sm font-medium text-white"
              >
                Sign In
              </Link>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default Navbar
