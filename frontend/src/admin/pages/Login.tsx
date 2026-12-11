import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Eye, EyeOff, Lock, Moon, ShieldCheck, Sun } from 'lucide-react'
import { api, ApiError } from '../../lib/api'
import { useAuth, type Me } from '../auth/AuthProvider'

export default function Login({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const { setMe } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [needOtp, setNeedOtp] = useState(false)
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const fieldClass = 'min-h-11 w-full rounded-xl border border-line bg-white px-4 py-2.5 text-base text-neutral-900 outline-none transition focus:border-neutral-700 focus:ring-4 focus:ring-neutral-900/10 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-100 dark:focus:border-neutral-400 dark:focus:ring-white/10 dark:placeholder:text-neutral-500'

  async function submit(e: FormEvent) {
    e.preventDefault()
    setErr(''); setBusy(true)
    try {
      setMe(await api<Me>('/api/auth/login', { method: 'POST', body: { username, password, otp: needOtp ? otp : undefined } }))
    } catch (ex) {
      if (ex instanceof ApiError && ex.message === 'otp_required') { setNeedOtp(true); setErr('') }
      else setErr(ex instanceof ApiError ? ex.message : 'Could not reach the server.')
    } finally { setBusy(false) }
  }

  return (
    <div className="grid min-h-screen bg-neutral-100 dark:bg-neutral-950 lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-neutral-950 lg:block">
        <img src="/assets/school/campus/hero-sunset.jpeg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 bg-linear-to-br from-black/45 via-black/30 to-black/80" />
        <div className="relative flex h-full flex-col justify-between border-r border-white/10 p-12 text-white">
          <div className="flex items-center gap-3"><img src="/assets/branding/saranath-crest-transparent.webp" alt="" className="h-14" /><div className="font-sans text-2xl font-bold">Saranath College</div></div>
          <div>
            <div className="font-sinhala text-4xl text-white/90">පඤ්ඤා නරානං රතනං</div>
            <p className="mt-4 max-w-md text-white/70">Administration portal. Only authorised staff may sign in. All activity is recorded.</p>
          </div>
        </div>
      </div>
      <div className="relative grid place-items-center bg-neutral-100 p-6 dark:bg-neutral-950 sm:p-8">
        <button type="button" onClick={toggleTheme} className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-line text-neutral-800 transition hover:bg-white dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'light'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="admin-login-card w-full max-w-sm border border-line bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-900 sm:p-8">
          <div className="mb-8 lg:hidden"><img src="/assets/branding/saranath-crest-transparent.webp" alt="" className="h-16" /></div>
          <div className="inline-flex h-12 w-12 items-center justify-center bg-neutral-950 text-white dark:bg-white dark:text-neutral-950"><Lock className="h-5 w-5" /></div>
          <h1 className="mt-5 font-sans text-4xl font-semibold text-neutral-950 dark:text-white">Admin sign in</h1>
          <p className="mt-1 text-sm text-muted">{needOtp ? 'Enter the 6-digit code from your authenticator app.' : 'Use the account given to you by the site administrator.'}</p>
          <div className="mt-8 space-y-4">
            {!needOtp ? (
              <>
                <div><label className="label dark:text-neutral-200" htmlFor="u">Email or username</label><input id="u" className={fieldClass} autoComplete="username" placeholder="Your admin email or username" value={username} onChange={(e) => setUsername(e.target.value)} required autoFocus maxLength={64} /></div>
                <div>
                  <label className="label dark:text-neutral-200" htmlFor="p">Password</label>
                  <div className="relative"><input id="p" type={show ? 'text' : 'password'} className={`${fieldClass} pr-12`} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required maxLength={128} />
                    <button type="button" onClick={() => setShow((s) => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" aria-label={show ? 'Hide password' : 'Show password'}>{show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button></div>
                </div>
              </>
            ) : (
              <div><label className="label dark:text-neutral-200" htmlFor="otp">Authentication code</label><input id="otp" className={`${fieldClass} text-center font-sans text-2xl tracking-[0.5em]`} inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} autoFocus required /></div>
            )}
            {err && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 ring-1 ring-red-200 dark:bg-red-950/40 dark:text-red-200 dark:ring-red-900" role="alert">{err}</p>}
            <button className="min-h-11 w-full bg-neutral-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-50 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
            {needOtp && <button type="button" className="w-full text-sm text-muted" onClick={() => { setNeedOtp(false); setOtp('') }}>Back</button>}
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-navy-700 dark:text-white/75" />Protected by account lockout, encrypted sessions and optional two-step sign-in.</p>
        </motion.form>
      </div>
    </div>
  )
}
