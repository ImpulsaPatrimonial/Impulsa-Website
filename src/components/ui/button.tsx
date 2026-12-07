import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'ix-host inline-flex items-center justify-center gap-2.5 min-h-[48px] xl:min-h-[52px] px-7 border text-sm font-semibold leading-5 tracking-btn whitespace-nowrap ' +
    'transition-[background-color,color,border-color] ease-ui focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 ' +
    'disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'duration-[450ms] bg-navy text-white border-navy hover:bg-transparent hover:text-navy focus-visible:bg-transparent focus-visible:text-navy',
        white:
          'duration-[450ms] bg-white text-navy border-white hover:bg-transparent hover:text-white focus-visible:bg-transparent focus-visible:text-white',
        outline:
          'duration-[350ms] bg-transparent text-navy border-navy/[.35] hover:bg-navy hover:text-white hover:border-navy',
        ghostDark:
          'duration-[350ms] bg-white/[.06] text-white border-white/[.55] hover:bg-white hover:text-navy hover:border-white',

        // Alias shadcn / usos internos
        default:
          'duration-[450ms] bg-navy text-white border-navy hover:bg-transparent hover:text-navy focus-visible:bg-transparent focus-visible:text-navy',
        destructive:
          'bg-destructive text-destructive-foreground hover:bg-destructive/90',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        ghost: 'border-transparent hover:bg-accent hover:text-accent-foreground',
        link: 'border-transparent text-brand underline-offset-4 hover:underline min-h-0 px-0',
      },
      size: {
        default: '',
        sm: 'min-h-11 px-5',
        lg: 'min-h-[48px] px-7 xl:min-h-[52px]',
        nav: 'min-h-[46px] px-[22px]',
        navSolid: 'min-h-11 px-[22px]',
        icon: 'min-h-10 w-10 px-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
