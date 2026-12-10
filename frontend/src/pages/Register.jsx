import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import {
  AuthLayout,
  Field,
  FormError,
  SubmitButton,
} from '../components/auth/AuthLayout'
import { useAuth } from '../context/AuthContext'
import { discoveryQuestions } from '../data/discoveryQuestions'

// Reuse the "where are you in your journey" options from the quiz
const stageOptions =
  discoveryQuestions.find((question) => question.key === 'level')?.options || []

function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/dashboard'

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    stage: '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setBusy(true)
    try {
      await register(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Save your progress, bookmark careers and pick up where you left off."
      footer={
        <>
          Already have an account?{' '}
          <Link
            to="/login"
            state={location.state}
            className="font-semibold text-[#3D5A1E]"
          >
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormError message={error} />
        <Field
          label="Full name"
          name="name"
          autoComplete="name"
          value={form.name}
          onChange={update}
          required
        />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update}
          required
        />

        <label className="block">
          <span className="text-sm font-medium text-[#2C2C2A]">
            Where are you right now?
          </span>
          <select
            name="stage"
            value={form.stage}
            onChange={update}
            className="mt-2 w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-[#6B9A38]"
          >
            <option value="">Choose one (optional)</option>
            {stageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={6}
          value={form.password}
          onChange={update}
          required
        />
        <Field
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={update}
          required
        />
        <SubmitButton busy={busy}>Create Account</SubmitButton>
      </form>
    </AuthLayout>
  )
}

export default Register
