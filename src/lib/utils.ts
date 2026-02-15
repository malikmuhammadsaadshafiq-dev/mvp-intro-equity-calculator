import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatPercent(value: number): string {
  return `${value}%`
}

export function calculateEquityCost(valuation: number, equityPercent: number): number {
  return (equityPercent / 100) * valuation
}

export function calculateCommissionCost(ltv: number, commissionPercent: number): number {
  return (commissionPercent / 100) * ltv
}