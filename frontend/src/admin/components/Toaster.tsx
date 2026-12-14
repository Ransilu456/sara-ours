import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertTriangle, CheckCircle2 } from 'lucide-react'
import { subscribeToasts, type ToastMessage } from '../lib/toast'

export function Toaster() {
  const [items, setItems] = useState<ToastMessage[]>([])

  useEffect(() => subscribeToasts((item) => {
    setItems((current) => [...current, item])
    window.setTimeout(() => setItems((current) => current.filter((toast) => toast.id !== item.id)), 3500)
  }), [])

  return (
    <div className="fixed bottom-5 left-1/2 z-100 flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-xl ${item.kind === 'ok' ? 'bg-navy-900' : 'bg-red-600'}`}>
            {item.kind === 'ok' ? <CheckCircle2 className="h-4 w-4 text-white/75" /> : <AlertTriangle className="h-4 w-4" />}
            {item.msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
