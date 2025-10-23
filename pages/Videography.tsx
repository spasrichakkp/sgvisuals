import React from 'react';
import Hero from '../components/Hero';
import { CheckCircle, PlayCircle } from 'lucide-react';

const features = [
    "Promotional & Brand Videos",
    "Corporate Documentaries & Interviews",
    "Social Media Video Content",
    "Event Videography & Live Streaming",
    "Drone & Aerial Footage",
    "Full-service Post-production"
];

const videoPlaceholders = [
    { id: 1, title: "Corporate Showcase", thumb: "https://picsum.photos/seed/video1/600/400" },
    { id: 2, title: "Product Launch", thumb: "https://picsum.photos/seed/video2/600/400" },
    { id: 3, title: "Customer Testimonial", thumb: "https://picsum.photos/seed/video3/600/400" },
];

const Videography: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Videography Services"
                subtitle="Bringing your brand to life with cinematic storytelling and high-quality video production."
                imageUrl="https://picsum.photos/seed/video-hero/1920/1080"
            />

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                         <div className="rounded-lg overflow-hidden order-last md:order-first">
                            <img src="https://picsum.photos/seed/videographer/800/600" alt="Videographer in action" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Dynamic Video, Lasting Impact</h2>
                            <p className="text-text-secondary mb-6">Video is the most engaging form of content on the web, and our team excels at producing videos that capture attention and drive action. We handle the entire process from concept and storyboarding to shooting, editing, and final delivery, ensuring a polished product that aligns perfectly with your brand's voice and objectives.</p>
                            <ul className="space-y-3">
                                {features.map(feature => (
                                    <li key={feature} className="flex items-center">
                                        <CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/>
                                        <span className="text-text-secondary">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">Featured Video Projects</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {videoPlaceholders.map(video => (
                             <div key={video.id} className="group relative rounded-lg overflow-hidden shadow-lg cursor-pointer">
                                <img src={video.thumb} alt={video.title} className="w-full h-full object-cover aspect-[16/9]" />
                                <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center transition-opacity duration-300 group-hover:bg-opacity-60">
                                    <PlayCircle className="h-20 w-20 text-white opacity-80 transform transition-transform duration-300 group-hover:scale-110" />
                                </div>
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="text-white text-lg font-bold">{video.title}</h3>
                                </div>
                             </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Videography;