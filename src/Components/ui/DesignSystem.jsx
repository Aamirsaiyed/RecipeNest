// Design System - Consistent UI Components
import React from 'react'

// Button variants for consistency
export const Button = ({
    variant = 'primary',
    size = 'md',
    children,
    className = '',
    ...props
}) => {
    const baseClasses = 'font-semibold rounded-full transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2'

    const variants = {
        primary: 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white focus:ring-emerald-300',
        secondary: 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white focus:ring-orange-300',
        outline: 'border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white focus:ring-emerald-300',
        ghost: 'text-emerald-600 hover:bg-emerald-50 focus:ring-emerald-300'
    }

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg'
    }

    return (
        <button
            className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </button>
    )
}

// Card component for consistency
export const Card = ({ children, className = '', hover = true, ...props }) => {
    const baseClasses = 'bg-white rounded-2xl shadow-lg overflow-hidden'
    const hoverClasses = hover ? 'hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]' : ''

    return (
        <div className={`${baseClasses} ${hoverClasses} ${className}`} {...props}>
            {children}
        </div>
    )
}

// Loading spinner
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
    const sizes = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    }

    return (
        <div className={`${sizes[size]} border-4 border-emerald-600 border-t-transparent rounded-full animate-spin ${className}`} />
    )
}

// Badge component
export const Badge = ({ variant = 'primary', children, className = '' }) => {
    const variants = {
        primary: 'bg-emerald-100 text-emerald-800',
        secondary: 'bg-orange-100 text-orange-800',
        success: 'bg-green-100 text-green-800',
        warning: 'bg-yellow-100 text-yellow-800',
        error: 'bg-red-100 text-red-800'
    }

    return (
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${variants[variant]} ${className}`}>
            {children}
        </span>
    )
}

export default { Button, Card, LoadingSpinner, Badge }
