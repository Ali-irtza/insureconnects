import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function sanitizePhoneNumber(value: unknown): string {
  if (typeof value !== 'string') {
    throw new Error('Invalid phone number')
  }

  const digits = value.replace(/[^\d]/g, '')

  let normalized: string
  if (digits.length === 10) {
    normalized = `+1${digits}`
  } else if (digits.length === 11 && digits.startsWith('1')) {
    normalized = `+1${digits.slice(1)}`
  } else {
    throw new Error('Invalid phone number')
  }

  if (!/^\+1\d{10}$/.test(normalized)) {
    throw new Error('Invalid phone number')
  }

  return normalized
}

export function validateEmailForBackend(value: unknown): string {
  if (typeof value !== 'string') {
    throw new Error('Invalid email address')
  }

  const cleaned = value.replace(/[\r\n]/g, '').trim().toLowerCase()

  const emailRegex = /^(?=.{1,254}$)(?=.{1,64}@)[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?\.)+[A-Za-z]{2,})$/
  if (!emailRegex.test(cleaned)) {
    throw new Error('Invalid email address')
  }

  const disposableDomains = [
    'mailinator.com',
    '10minutemail.com',
    'trashmail.com',
    'guerrillamail.com',
    'tempmail.com',
  ]

  const domain = cleaned.split('@')[1]
  if (!domain || disposableDomains.includes(domain)) {
    throw new Error('Disposable email addresses are not allowed')
  }

  return cleaned
}
