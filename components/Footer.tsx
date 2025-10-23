import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Linkedin, ArrowRight } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <>
            <section className="bg-base-200 py-20">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-4xl md:text-5xl font-extrabold text-text-primary mb-4">Let's work together.</h2>
                    <p className="max-w-2xl mx-auto text-text-secondary mb-8">Ready to start your next project with us? That's great! Give us a call or send us an email and we will get back to you as soon as possible!</p>
                     <Link to="/contact" className="inline-flex items-center justify-center bg-brand-primary text-white font-bold py-3 px-8 rounded-md hover:bg-brand-primary/90 transition-all duration-300 transform hover:scale-105">
                        Get a Quote <ArrowRight className="ml-2 h-5 w-5"/>
                     </Link>
                </div>
            </section>
            <footer className="bg-base-100 border-t border-base-300">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                        <div className="md:col-span-4 space-y-4">
                            <Link to="/" className="text-2xl font-black text-text-primary tracking-wider">
                                SGVisuals<span className="text-brand-primary">.</span>
                            </Link>
                            <p className="text-text-secondary text-sm">Creative solutions for the modern world. We capture moments and build brands.</p>
                            <div className="flex space-x-4">
                                <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors"><Instagram /></a>
                                <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors"><Facebook /></a>
                                <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors"><Twitter /></a>
                                <a href="#" className="text-text-secondary hover:text-brand-primary transition-colors"><Linkedin /></a>
                            </div>
                        </div>
                        <div className="md:col-span-2">
                            <h3 className="font-semibold text-text-primary mb-4">Company</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/about" className="text-text-secondary hover:text-brand-primary transition-colors">About Us</Link></li>
                                <li><Link to="/portfolio" className="text-text-secondary hover:text-brand-primary transition-colors">Portfolio</Link></li>
                                <li><Link to="/blog" className="text-text-secondary hover:text-brand-primary transition-colors">Blog</Link></li>
                            </ul>
                        </div>
                        <div className="md:col-span-3">
                            <h3 className="font-semibold text-text-primary mb-4">Services</h3>
                            <ul className="space-y-2 text-sm">
                                <li><Link to="/services/photography" className="text-text-secondary hover:text-brand-primary transition-colors">Photography</Link></li>
                                <li><Link to="/services/videography" className="text-text-secondary hover:text-brand-primary transition-colors">Videography</Link></li>
                                <li><Link to="/services/social-media" className="text-text-secondary hover:text-brand-primary transition-colors">Social Media Marketing</Link></li>
                                <li><Link to="/services/seo" className="text-text-secondary hover:text-brand-primary transition-colors">Search Engine Optimization</Link></li>
                            </ul>
                        </div>
                         <div className="md:col-span-3">
                            <h3 className="font-semibold text-text-primary mb-4">Contact</h3>
                            <ul className="space-y-2 text-sm text-text-secondary">
                                <li>123 Creative Lane, New York, NY</li>
                                <li><a href="mailto:contact@sgvisuals.com" className="hover:text-brand-primary">contact@sgvisuals.com</a></li>
                                <li><a href="tel:5551234567" className="hover:text-brand-primary">(555) 123-4567</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 pt-8 border-t border-base-300 text-center text-text-secondary text-sm">
                        <p>&copy; {new Date().getFullYear()} SGVisuals. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    );
};

export default Footer;