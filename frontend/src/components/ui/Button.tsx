import * as React from "react"
import { cn } from "@/lib/utils"

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:scale-95 shine-effect overflow-hidden relative",
          {
            'bg-gradient-to-r from-purple-600 to-violet-600 text-white hover:from-purple-700 hover:to-violet-700 shadow-lg shadow-purple-200 hover:shadow-2xl hover:shadow-purple-400 hover:scale-110 hover:-translate-y-1 animate-glow': variant === 'default',
            'border-2 border-purple-200 bg-white text-gray-700 hover:bg-purple-50 hover:border-purple-400 hover:shadow-xl hover:scale-110 hover:-translate-y-1': variant === 'outline',
            'hover:bg-purple-50 text-gray-700 hover:scale-110': variant === 'ghost',
            'h-10 px-5 py-2 gap-2': size === 'default',
            'h-9 rounded-lg px-3 gap-1.5 text-sm': size === 'sm',
            'h-12 rounded-xl px-8 gap-2 text-base': size === 'lg',
          },
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }

