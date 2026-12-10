import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import {
  AuthLayout,
  Field,
  FormError,
  SubmitButton,
} from '../components/auth/AuthLayout'
import { useAuth } from '../context/AuthContext'

function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/dashboard'

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(form)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to continue your roadmap and see your saved careers."
      footer={
        <>
          New to YojanaMap?{' '}
          <Link
            to="/register"
            state={location.state}
            className="font-semibold text-[#3D5A1E]"
          >
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <FormError message={error} />
        <Field
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update}
          required
        />
        <Field
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={form.password}
          onChange={update}
          required
        />
        <SubmitButton busy={busy}>Sign In</SubmitButton>
      </form>
    </AuthLayout>
  )
}

export default Login
