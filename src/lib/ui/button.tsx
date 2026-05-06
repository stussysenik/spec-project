import type { ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-0)] disabled:pointer-events-none disabled:opacity-45',
  {
    variants: {
      variant: {
        primary:
          'border-[color:var(--line-strong)] bg-[color:var(--accent-strong)] px-4 py-2 text-[color:var(--surface-0)] hover:-translate-y-0.5',
        subtle:
          'border-[color:var(--line-soft)] bg-[color:var(--surface-2)] px-4 py-2 text-[color:var(--ink-soft)] hover:border-[color:var(--line-strong)]',
        ghost:
          'border-transparent bg-transparent px-3 py-2 text-[color:var(--ink-soft)] hover:bg-[color:var(--surface-2)]',
      },
      size: {
        sm: 'h-9',
        md: 'h-11',
      },
    },
    defaultVariants: {
      variant: 'subtle',
      size: 'md',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export function Button({ className, size, variant, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ className, size, variant }))} {...props} />
}
