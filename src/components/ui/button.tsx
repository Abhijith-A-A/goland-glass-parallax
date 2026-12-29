import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#233D30] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[#233D30] text-[#F6F4F0] hover:bg-[#1A2F24] shadow-[0_10px_24px_-10px_rgba(35,61,48,0.45)]',
        glass: 'frosted-sm text-[#1C1C1A] hover:bg-white/85',
        outline: 'border border-[#1C1C1A]/15 bg-white text-[#1C1C1A] hover:bg-[#F6F4F0]',
        accent: 'bg-[#C27B32] text-white hover:bg-[#A96827]',
        ghost: 'text-[#1C1C1A] hover:bg-black/5',
      },
      size: {
        default: 'h-11 px-5',
        lg: 'h-12 px-7 text-[15px]',
        sm: 'h-9 px-4 text-[13px]',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
)
Button.displayName = 'Button'
