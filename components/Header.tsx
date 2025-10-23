import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Blog', path: '/blog' },
];

const Header: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    const activeLinkClass = 'text-brand-primary';
    const inactiveLinkClass = 'text-text-primary hover:text-brand-primary transition-colors duration-300';

    return (
        <header className="bg-base-100/80 backdrop-blur-lg sticky top-0 z-50 border-b border-base-300">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <Link to="/" className="text-2xl font-black text-text-primary tracking-wider">
                        SGVisuals<span className="text-brand-primary">.</span>
                    </Link>
                    <nav className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-sm font-medium ${isActive ? activeLinkClass : inactiveLinkClass}`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </nav>
                    <div className="hidden md:flex items-center">
                        <Link to="/contact" className="bg-brand-primary text-white font-semibold py-2 px-5 rounded-md hover:bg-brand-primary/90 transition-colors duration-300">
                            Get a Quote
                        </Link>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-text-primary">
                            {isOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile Menu */}
            <div
                className={`md:hidden absolute top-20 left-0 w-full bg-base-200 transition-all duration-300 ease-in-out overflow-hidden shadow-lg ${
                    isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
                }`}
            >
                <nav className="flex flex-col space-y-2 p-4">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                `text-lg py-2 px-3 rounded-md ${isActive ? 'bg-brand-primary text-white' : 'text-text-primary hover:bg-base-300'}`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                    <Link to="/contact" onClick={() => setIsOpen(false)} className="bg-brand-primary text-white font-semibold w-full text-center py-3 px-5 rounded-md hover:bg-brand-primary/90 transition-colors duration-300 mt-4">
                        Get a Quote
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;