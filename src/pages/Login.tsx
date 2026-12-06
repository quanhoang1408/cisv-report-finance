import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { signInWithPassword, supabase } from '../lib/supabase'
import { Frame, Header, Field, PrimaryButton, Spinner } from '../components/ui'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!supabase) return
    
    const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN') {
        setIsLoggedIn(true)
        // Redirect to home page after successful login
        const redirectUrl = location.state?.from?.pathname || '/'
        navigate(redirectUrl, { replace: true })
      } else if (event === 'SIGNED_OUT') {
        setIsLoggedIn(false)
      }
    })

    // Check current session
    supabase.auth.getSession().then(({ data }) => {
      setIsLoggedIn(!!data.session)
    })

    return () => {
      authListener.subscription.unsubscribe()
    }
  }, [navigate, location])

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setErr('')
    setBusy(true)
    
    try {
      await signInWithPassword(email.trim(), password)
      setPassword('')
    } catch (ex) {
      setErr((ex as Error).message)
    } finally {
      setBusy(false)
    }
  }

  if (isLoggedIn) {
    return (
      <Frame nav={false}>
        <Header label="Đang tải..." title="Đăng nhập" />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <Spinner />
        </div>
      </Frame>
    )
  }

  return (
    <Frame nav={false}>
      <Header label="Đăng nhập" title="CISV Finance" />
      <div className="p-5 max-w-[480px] mx-auto">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Email">
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="leader@example.com"
              className="input"
            />
          </Field>
          
          <Field label="Mật khẩu">
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="input"
            />
          </Field>
          
          {err && <p className="text-[13px] neg">{err}</p>}
          
          <div className="mt-6">
            <PrimaryButton type="submit" disabled={busy}>
              {busy ? <Spinner /> : 'Đăng nhập'}
            </PrimaryButton>
          </div>
        </form>
        
        <div className="mt-6 text-center text-[13px] text-neutral-700">
          <p>Đăng nhập để xem thông tin đoàn</p>
        </div>
      </div>
    </Frame>
  )
}