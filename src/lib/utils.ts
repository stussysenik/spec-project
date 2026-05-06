import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatShortcut(label: string) {
  return navigator.platform.toLowerCase().includes('mac') ? label : label.replace('Cmd', 'Ctrl')
}
