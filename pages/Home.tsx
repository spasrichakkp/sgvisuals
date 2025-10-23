import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Video, BarChart2, Search, ArrowRight, Briefcase, Smile, CheckSquare } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const services = [
    { icon: <Camera className="h-12 w-12 text-brand-primary"/>, title: 'Photography', description: 'Stunning, high-resolution photos that capture the essence of your brand.', link: '/services/photography' },
    { icon: <Video className="h-12 w-12 text-brand-primary"/>, title: 'Videography', description: 'Engaging video content that tells your story and captivates your audience.', link: '/services/videography' },
    { icon: <BarChart2 className="h-12 w-12 text-brand-primary"/>, title: 'Social Media', description: 'Strategic social media management to grow your online presence.', link: '/services/social-media' },
    { icon: <Search className="h-12 w-12 text-brand-primary"/>, title: 'SEO Services', description: 'Boost your visibility and rank higher with our expert SEO strategies.', link: '/services/seo' },
];

const portfolioItems = [
    { id: 1, title: 'Corporate Headshots', category: 'Photography', image: 'https://picsum.photos/seed/p1/600/400' },
    { id: 2, title: 'Brand Story Video', category: 'Videography', image: 'https://picsum.photos/seed/p2/600/400' },
    { id: 3, title: 'Instagram Campaign', category: 'Social Media', image: 'https://picsum.photos/seed/p3/600/400' },
];

const Home: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            {/* Hero Section */}
            <div className="relative h-screen min-h-[600px] text-white flex items-center justify-center text-center overflow-hidden">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute z-0 w-auto min-w-full min-h-full max-w-none"
                    poster="https://picsum.photos/seed/home-video/1920/1080"
                >
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-a-downtown-street-in-a-large-city-at-dusk-42633-large.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-black bg-opacity-70"></div>
                <div className="relative z-10 p-4">
                    <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight mb-4">Crafting Visual Stories</h1>
                    <p className="max-w-3xl mx-auto text-lg md:text-xl text-text-secondary mb-8">We are a full-service creative agency dedicated to bringing your brand's vision to life through stunning visuals and effective marketing strategies.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                         <Link to="/portfolio" className="bg-brand-primary text-white font-bold py-3 px-8 rounded-md hover:bg-brand-primary/90 transition-transform duration-300 transform hover:scale-105">View Our Work</Link>
                         <Link to="/contact" className="bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-md hover:bg-white hover:text-base-100 transition-all duration-300 transform hover:scale-105">Get In Touch</Link>
                    </div>
                </div>
            </div>

            {/* Services Section */}
            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
                        <p className="text-text-secondary">We offer a complete suite of digital marketing and creative services to elevate your brand.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map(service => (
                           <ServiceCard key={service.title} {...service} />
                        ))}
                    </div>
                </div>
            </section>
            
            {/* Impact Section */}
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                        <div className="p-4">
                            <CheckSquare className="h-12 w-12 text-brand-primary mx-auto mb-4"/>
                            <p className="text-5xl font-extrabold text-white">150+</p>
                            <p className="text-text-secondary mt-2">Projects Completed</p>
                        </div>
                         <div className="p-4">
                            <Smile className="h-12 w-12 text-brand-primary mx-auto mb-4"/>
                            <p className="text-5xl font-extrabold text-white">99%</p>
                            <p className="text-text-secondary mt-2">Client Satisfaction</p>
                        </div>
                         <div className="p-4">
                            <Briefcase className="h-12 w-12 text-brand-primary mx-auto mb-4"/>
                            <p className="text-5xl font-extrabold text-white">10+</p>
                            <p className="text-text-secondary mt-2">Years of Experience</p>
                        </div>
                    </div>
                </div>
            </section>
            
            {/* Recent Work Section */}
            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Recent Work</h2>
                        <p className="text-text-secondary">A glimpse into some of our favorite projects.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {portfolioItems.map(item => (
                             <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-[4/3]">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <h3 className="text-xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h3>
                                    <p className="text-brand-primary transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{item.category}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-12">
                         <Link to="/portfolio" className="inline-flex items-center font-bold text-brand-primary hover:underline">
                            View Full Portfolio <ArrowRight className="ml-2 h-5 w-5" />
                         </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;