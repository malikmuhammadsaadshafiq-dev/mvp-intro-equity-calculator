'use client'

import { cn } from '@/lib/utils'

interface InputFieldProps {
  label: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  type?: 'text' | 'number'
  error?: string
  min?: string
  max?: string
  step?: string
}

export function InputField({
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
  error,
  min,
  max,
  step,
}: InputFieldProps) {
  return (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-text-primary">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        className={cn(
          'w-full h-8 px-2.5 text-sm bg-transparent border rounded-md',
          'text-text-primary placeholder:text-text-tertiary',
          'transition-colors duration-150',
          'focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/15',
          error ? 'border-error focus:ring-error/15' : 'border-border-default'
        )}
      />
      {error && (
        <p className="text-xs text-error">{error}</p>
      )}
    </div>
  )
}