import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { Camera, Video, BarChart2, Search } from 'lucide-react';

const services = [
    { icon: <Camera className="h-12 w-12 text-brand-primary"/>, title: 'Photography', description: 'Stunning, high-resolution photos that capture the essence of your brand.', link: '/services/photography' },
    { icon: <Video className="h-12 w-12 text-brand-primary"/>, title: 'Videography', description: 'Engaging video content that tells your story and captivates your audience.', link: '/services/videography' },
    { icon: <BarChart2 className="h-12 w-12 text-brand-primary"/>, title: 'Social Media Management', description: 'Strategic social media management to grow your online presence and engage your community.', link: '/services/social-media' },
    { icon: <Search className="h-12 w-12 text-brand-primary"/>, title: 'SEO Services', description: 'Boost your visibility and rank higher on search engines with our expert SEO strategies.', link: '/services/seo' },
];

const Services: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Our Services"
                subtitle="Comprehensive creative and marketing solutions to elevate your brand's presence."
                imageUrl="https://picsum.photos/seed/services-hero/1920/1080"
            />

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map(service => (
                           <ServiceCard key={service.title} {...service} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;