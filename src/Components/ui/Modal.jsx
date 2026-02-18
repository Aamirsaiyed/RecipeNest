import React, { useState } from 'react'

const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
    if (!isOpen) return null

    const getSizeClasses = () => {
        switch (size) {
            case 'sm': return 'max-w-md'
            case 'lg': return 'max-w-4xl'
            case 'xl': return 'max-w-6xl'
            case 'full': return 'max-w-full mx-4'
            default: return 'max-w-2xl'
        }
    }

    return (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            />

            {/* Modal */}
            <div className={`relative bg-white rounded-2xl shadow-xl ${getSizeClasses()} w-full max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200`}>
                {/* Header */}
                {title && (
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                )}

                {/* Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default Modal
