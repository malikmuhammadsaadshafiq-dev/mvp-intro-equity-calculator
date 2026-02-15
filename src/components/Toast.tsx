'use client'

import { useEffect } from 'react'
import { cn } from '@/lib/utils'

interface ToastProps {
  message: string
  type: 'success' | 'error' | 'info'
  onClose: () => void
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div
      className={cn(
        'fixed bottom-4 right-4 px-4 py-3 rounded-lg shadow-lg',
        'animate-slide-up font-medium text-sm',
        type === 'success' && 'bg-success/90 text-white',
        type === 'error' && 'bg-error/90 text-white',
        type === 'info' && 'bg-accent text-black'
      )}
    >
      {message}
    </div>
  )
}