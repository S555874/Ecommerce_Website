'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

interface LoadingSpinnerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg'
}

const LoadingSpinner = React.forwardRef<HTMLDivElement, LoadingSpinnerProps>(
  ({ className, size = 'md', ...props }, ref) => {
    const sizes = {
      sm: 'h-4 w-4 border-2',
      md: 'h-8 w-8 border-3',
      lg: 'h-12 w-12 border-4',
    }

    return (
      <div
        ref={ref}
        className={cn(
          'animate-spin rounded-full border-slate-300 border-t-slate-900',
          sizes[size],
          className
        )}
        {...props}
      />
    )
  }
)
LoadingSpinner.displayName = 'LoadingSpinner'

const LoadingDots = () => {
  return (
    <div className="flex space-x-2">
      <div className="h-2 w-2 animate-bounce rounded-full bg-slate-900 [animation-delay:-0.3s]"></div>
      <div className="h-2 w-2 animate-bounce rounded-full bg-slate-900 [animation-delay:-0.15s]"></div>
      <div className="h-2 w-2 animate-bounce rounded-full bg-slate-900"></div>
    </div>
  )
}

export { LoadingSpinner, LoadingDots }
