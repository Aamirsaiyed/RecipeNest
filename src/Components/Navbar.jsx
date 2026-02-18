import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const navItems = [
        { name: 'Home', href: '/', ariaLabel: 'Navigate to Home page' },
        { name: 'Recipes', href: '/recipes', ariaLabel: 'Browse our recipe collection' },
        { name: 'About', href: '/about', ariaLabel: 'Learn more about RecipeNest' },
        { name: 'Create Recipe', href: '/create', ariaLabel: 'Get in touch with us' }
    ]

    return (
        <header className="sticky top-0 z-50 bg-gradient-to-r from-orange-50/95 via-amber-50/95 to-orange-50/95 backdrop-blur-lg shadow-xl border-b border-orange-100/30">

            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" role="navigation" aria-label="Main navigation">
                <div className="flex justify-between items-center h-20">

                    {/* Brand Logo */}
                    <div className="flex items-center space-x-3">
                        <NavLink
                            to="#home" className="flex items-center space-x-3 group" aria-label="RecipeNest home page">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-600 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-lg transition-all duration-300 group-hover:scale-[1.02]">
                                    <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <h1 className="text-2xl font-bold text-emerald-800 tracking-tight group-hover:text-emerald-700 transition-colors duration-300">RecipeNest</h1>
                                <span className="text-xs text-emerald-600 -mt-1 font-medium group-hover:text-emerald-500 transition-colors duration-300">Culinary Paradise</span>
                            </div>
                        </NavLink>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden lg:block">
                        <ul className="flex items-baseline space-x-8" role="list">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <NavLink style={(e) => ({ color: e.isActive ? '#E3570C ' : '#065f46' })}
                                        to={item.href}
                                        className="nav-link text-emerald-700 hover:text-orange-600 px-3 py-2 text-sm font-medium transition-colors duration-300 relative group"
                                        aria-label={item.ariaLabel}
                                    >
                                        <span className="relative hover:text-orange-600">{item.name}</span>
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Search Bar and CTA */}
                    <div className="hidden lg:flex items-center space-x-4">
                        <div className="relative">
                            <input
                                id="desktop-search"
                                type="text"
                                placeholder="Search recipes..."
                                className="pl-6 pr-4 py-2 w-64 text-sm text-emerald-800 bg-white/70 backdrop-blur-sm border border-orange-200/50 rounded-full focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none"
                                aria-describedby="search-description"
                            />
                        </div>
                        <button
                            className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-lg transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
                            aria-label="Get started with RecipeNest"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="lg:hidden">
                        <button
                            onClick={toggleMenu}
                            className="inline-flex items-center justify-center p-2 rounded-lg text-emerald-700 hover:text-orange-600 hover:bg-orange-100/30 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-orange-300 transition-all duration-300"
                            aria-expanded={isMenuOpen}
                            aria-label="Toggle main menu"
                        >
                            {!isMenuOpen ? (
                                <svg className="block h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            ) : (
                                <svg className="block h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile menu */}
                {isMenuOpen && (
                    <div className="lg:hidden bg-white/95 backdrop-blur-md border-t border-orange-100/50 shadow-lg animate-fade-in">
                        <ul className="px-2 pt-2 pb-3 space-y-1 sm:px-3" role="list">
                            {navItems.map((item, index) => (
                                <li key={index}>
                                    <NavLink
                                        to={item.href}
                                        className="text-emerald-700 hover:text-orange-600 block px-3 py-2 text-base font-medium transition-colors duration-300 relative group"
                                        aria-label={item.ariaLabel}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <span className="relative hover:text-orange-600">{item.name}</span>

                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                        <div className="pt-4 pb-3 border-t border-orange-100/50">
                            <div className="px-3 space-y-3">
                                <div className="relative">
                                    <input
                                        id="mobile-search"
                                        type="text"
                                        placeholder="Search recipes..."
                                        className="pl-10 pr-4 py-2 w-full text-sm text-emerald-800 bg-white/70 backdrop-blur-sm border border-orange-200/50 rounded-full focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all duration-300 shadow-sm focus:outline-none"
                                    />
                                </div>
                                <button
                                    className="w-full bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 shadow-lg hover:shadow-lg transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-orange-300"
                                    aria-label="Get started with RecipeNest"
                                >
                                    Get Started
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    )
}

export default Navbar