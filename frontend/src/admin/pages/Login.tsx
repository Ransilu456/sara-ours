import { useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { Eye, EyeOff, Lock, Moon, ShieldCheck, Sun } from 'lucide-react'
import { api, ApiError } from '../../lib/api'
import { useAuth, type Me } from '../auth/auth'

export default function Login({ theme, toggleTheme }: { theme: 'dark' | 'light'; toggleTheme: () => void }) {
  const { setMe } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [otp, setOtp] = useState('')
  const [needOtp, setNeedOtp] = useState(false)
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  const fieldClass = 'min-h-12 w-full rounded-md border border-[#d8d6d1] bg-[#f5f4f1] px-4 py-3 text-base text-[#171717] outline-none transition focus:border-gold-500 focus:ring-4 focus:ring-gold-500/15 dark:border-[#243c64] dark:bg-[#0b1b38] dark:text-white dark:placeholder:text-neutral-500 dark:focus:border-gold-400 dark:focus:ring-gold-400/10'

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
    <div className="grid min-h-dvh bg-[#f5f4f1] dark:bg-black lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-neutral-950 lg:block">
        <img src="/assets/school/college/hero-sunset.jpeg" alt="සරණත් විදුහල් පරිසරය" className="absolute inset-0 h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 bg-linear-to-br from-black/45 via-black/30 to-black/80" />
        <div className="relative flex h-full flex-col justify-between border-r border-white/10 p-12 text-white">
          <div className="flex items-center gap-3"><img src="/assets/branding/saranath-crest-transparent.webp" alt="සරණත් විදුහල් ලාංඡනය" className="h-14" /><div className="font-sans text-2xl font-bold">Saranath College</div></div>
          <div>
            <div className="font-sinhala text-4xl text-white/90">පඤ්ඤා නරානං රතනං</div>
            <p className="mt-4 max-w-md text-white/70">Administration portal. Only authorised staff may sign in. All activity is recorded.</p>
          </div>
        </div>
      </div>
      <div className="relative grid place-items-center bg-[#f5f4f1] p-6 dark:bg-black sm:p-8">
        <button type="button" onClick={toggleTheme} className="absolute right-4 top-4 grid h-11 w-11 place-items-center border border-line text-neutral-800 transition hover:bg-white dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-900" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} aria-pressed={theme === 'light'} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
        <motion.form onSubmit={submit} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="admin-login-card w-full max-w-sm border border-[#dedede] bg-white p-6 shadow-[0_24px_64px_rgba(6,23,61,.12)] dark:border-[#243c64] dark:bg-[#07152b] sm:p-8">
          <div className="mb-6 flex justify-center lg:hidden"><img src="/assets/branding/saranath-crest-transparent.webp" alt="" className="h-16" /></div>
          <div className="mx-auto grid h-14 w-14 place-items-center border border-gold-500/60 bg-navy-900 text-gold-300 shadow-[0_10px_28px_rgba(6,23,61,.18)]"><Lock className="h-5 w-5" /></div>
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
            <button className="min-h-12 w-full rounded-md border border-gold-500 bg-gold-400 px-5 py-3 text-sm font-bold text-navy-950 shadow-[0_10px_24px_rgba(217,168,69,.18)] transition hover:border-gold-300 hover:bg-gold-300 disabled:pointer-events-none disabled:opacity-50" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
            {needOtp && <button type="button" className="w-full text-sm text-muted" onClick={() => { setNeedOtp(false); setOtp('') }}>Back</button>}
          </div>
          <p className="mt-8 flex items-center gap-2 text-xs text-muted"><ShieldCheck className="h-4 w-4 text-navy-700 dark:text-white/75" />Protected by account lockout, encrypted sessions and optional two-step sign-in.</p>
        </motion.form>
      </div>
    </div>
  )
}
