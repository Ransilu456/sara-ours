export type ToastKind = 'ok' | 'err'
export type ToastMessage = { id: number; msg: string; kind: ToastKind }

type ToastListener = (toast: ToastMessage) => void

let listener: ToastListener | null = null

export function subscribeToasts(nextListener: ToastListener) {
  listener = nextListener
  return () => {
    if (listener === nextListener) listener = null
  }
}

export function toast(msg: string, kind: ToastKind = 'ok') {
  listener?.({ id: Date.now() + Math.random(), msg, kind })
}
