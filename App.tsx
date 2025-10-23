
import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const Photography = lazy(() => import('./pages/Photography'));
const Videography = lazy(() => import('./pages/Videography'));
const SocialMedia = lazy(() => import('./pages/SocialMedia'));
const SEO = lazy(() => import('./pages/SEO'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const Blog = lazy(() => import('./pages/Blog'));
const Contact = lazy(() => import('./pages/Contact'));

const LoadingFallback: React.FC = () => (
    <div className="flex items-center justify-center h-screen bg-base-100">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-brand-primary"></div>
    </div>
);

const App: React.FC = () => {
    const location = useLocation();

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Header />
            <main className="flex-grow">
                 <ScrollToTop />
                 <Suspense fallback={<LoadingFallback />}>
                    <Routes location={location}>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/services/photography" element={<Photography />} />
                        <Route path="/services/videography" element={<Videography />} />
                        <Route path="/services/social-media" element={<SocialMedia />} />
                        <Route path="/services/seo" element={<SEO />} />
                        <Route path="/portfolio" element={<Portfolio />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </Suspense>
            </main>
            <Footer />
        </div>
    );
};

export default App;
