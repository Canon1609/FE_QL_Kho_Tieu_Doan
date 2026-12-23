import Alert from '../components/Alert'
import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import GoogleCredentialButton from '../components/GoogleCredentialButton' 
import { useAuth } from '../context/useAuth'

export default function LoginPage() {
  const { user, loading, signIn, signInGoogle } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  if (loading) return <p role="status" className="page-status">Đang xác thực…</p>
  if (user) return <Navigate to="/" replace />
  async function submit(event) {
    event.preventDefault()
    if (pending) return
    setError(''); setPending(true)
    try {
      await signIn(username, password, remember)
      navigate(location.state?.from || '/', { replace: true })
    } catch (err) {
      if (err.response?.status === 429) {
        const seconds = Number(err.response.headers?.['retry-after'] || err.response.data?.retryAfter || 0)
        const wait = seconds > 0 ? ` Vui lòng thử lại sau ${seconds < 60 ? `${seconds} giây` : `${Math.ceil(seconds / 60)} phút`}.` : ' Vui lòng thử lại sau ít phút.'
        setError(`Bạn đã thao tác quá nhiều lần.${wait}`)
      } else setError(err.response?.status === 401 ? 'Tên đăng nhập hoặc mật khẩu không đúng.' : 'Không thể đăng nhập. Vui lòng thử lại.')
    } finally { setPending(false) }
  }
  async function google(credential) {
    if (pending) return
    setError(''); setPending(true)
    try { await signInGoogle(credential, remember); navigate('/', { replace: true }) }
    catch (err) { setError(err.response?.data?.message || 'Không thể đăng nhập bằng Google.') }
    finally { setPending(false) }
  }
  return <main className="login-screen"><section className="login-panel" aria-labelledby="login-title">
    <header className="login-brand">
      <img className="system-logo" src="/Logo_QSQK7.png" alt="Biểu trưng Quân sự Quân khu 7" />
      <div><p className="login-kicker">HỆ THỐNG QUẢN LÝ DOANH TRẠI</p><h1 id="login-title">TIỂU ĐOÀN 5</h1></div>
    </header>
    <p className="login-description">Đăng nhập để truy cập Hệ thống quản lý doanh trại Tiểu đoàn 5</p>
    <form onSubmit={submit}>
      <label htmlFor="username">Tên đăng nhập</label><input id="username" autoComplete="username" value={username} maxLength={100} required onChange={(e) => setUsername(e.target.value)} />
      <label htmlFor="password">Mật khẩu</label><div className="login-password"><input id="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" value={password} required onChange={(e) => setPassword(e.target.value)} /><button type="button" className="password-toggle" aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'} aria-pressed={showPassword} onClick={() => setShowPassword(value => !value)}>{showPassword ? <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3l18 18"/><path d="M10.6 10.6a2 2 0 0 0 2.8 2.8"/><path d="M9.9 5.2A11 11 0 0 1 12 5c5 0 9.3 3.1 11 7-0.6 1.4-1.6 2.7-2.8 3.7M6.2 6.2C4.3 7.4 2.8 9.1 1 12c1.7 3.9 6 7 11 7 1.2 0 2.3-.2 3.4-.5"/></svg> : <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>}</button></div>
      <div className="login-options"><label className="remember-option"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Ghi nhớ đăng nhập</label><Link to="/forgot-password">Quên mật khẩu?</Link></div>
      {error && <Alert>{error}</Alert>}
      <button className="login-submit" disabled={pending} type="submit">{pending ? 'Đang đăng nhập…' : 'Đăng nhập'}</button>
    </form>
    <div className="auth-divider"><span>Hoặc tiếp tục với</span></div>
    <div className="login-google"><GoogleCredentialButton onCredential={google} /></div>
  </section></main>
}
