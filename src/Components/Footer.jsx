import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
    const currentYear = new Date().getFullYear()

    const footerLinks = {
        recipes: [
            { name: 'All Recipes', href: '/recipes' },
            { name: 'Chicken', href: '/recipes' },
            { name: 'Beef', href: '/recipes' },
            { name: 'Desserts', href: '/recipes' },
            { name: 'Create Recipe', href: '/create' }
        ],
        company: [
            { name: 'Home', href: '/' },
            { name: 'Recipes', href: '/recipes' },
            { name: 'Favorites', href: '/favorites' },
            { name: 'About Us', href: '/about' },
            { name: 'Create Recipe', href: '/create' }
        ],
        social: [
            { name: 'Facebook', href: '#', icon: '📘' },
            { name: 'Instagram', href: '#', icon: '📷' },
            { name: 'Twitter', href: '#', icon: '🐦' },
            { name: 'YouTube', href: '#', icon: '📺' }
        ]
    }

    return (
        <footer className="bg-gradient-to-r from-emerald-800 to-emerald-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Main Footer Content */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Section */}
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-amber-600 rounded-xl flex items-center justify-center">
                                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M8.1 13.34l2.83-2.83L3.91 3.5c-1.56 1.56-1.56 4.09 0 5.66l4.19 4.18zm6.78-1.81c1.53.71 3.68.21 5.27-1.38 1.91-1.91 2.28-4.65.81-6.12-1.46-1.46-4.20-1.10-6.12.81-1.59 1.59-2.09 3.74-1.38 5.27L3.7 19.87l1.41 1.41L12 14.41l6.88 6.88 1.41-1.41L13.41 13l1.47-1.47z" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold">RecipeNest</h3>
                                <p className="text-emerald-200 text-sm">Culinary Paradise</p>
                            </div>
                        </div>
                        <p className="text-emerald-100 leading-relaxed mb-6">
                            Your trusted companion in the culinary world. We bring you closer to the joy of cooking
                            with carefully curated recipes from around the globe.
                        </p>
                        <div className="flex space-x-4">
                            {footerLinks.social.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="w-10 h-10 bg-emerald-700 hover:bg-emerald-600 rounded-full flex items-center justify-center transition-colors duration-300"
                                    aria-label={item.name}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Recipes Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Recipes</h4>
                        <ul className="space-y-3">
                            {footerLinks.recipes.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-emerald-200 hover:text-white transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.href}
                                        className="text-emerald-200 hover:text-white transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Newsletter Section */}
                <div className="border-t border-emerald-700 mt-12 pt-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        <div>
                            <h4 className="text-lg font-semibold mb-2">Stay Updated</h4>
                            <p className="text-emerald-200">
                                Subscribe to our newsletter for the latest recipes and cooking tips.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-2 rounded-full bg-emerald-700 text-white placeholder-emerald-300 border border-emerald-600 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent"
                            />
                            <button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 transform hover:scale-105">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-emerald-700 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center">
                    <p className="text-emerald-200 text-sm">
                        © {currentYear} RecipeNest. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 sm:mt-0">
                        <Link to="/privacy" className="text-emerald-200 hover:text-white text-sm transition-colors duration-300">
                            Privacy
                        </Link>
                        <Link to="/terms" className="text-emerald-200 hover:text-white text-sm transition-colors duration-300">
                            Terms
                        </Link>
                        <Link to="/cookies" className="text-emerald-200 hover:text-white text-sm transition-colors duration-300">
                            Cookies
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
