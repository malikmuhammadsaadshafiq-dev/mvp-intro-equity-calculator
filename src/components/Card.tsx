'use client'

import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export function Card({ children, className, hover = false }: CardProps) {
  return (
    <div
      className={cn(
        'bg-bg-raised border border-border-default rounded-lg p-4',
        hover && 'transition-colors duration-150 hover:bg-bg-hover hover:border-border-strong cursor-pointer',
        className
      )}
    >
      {children}
    </div>
  )
}