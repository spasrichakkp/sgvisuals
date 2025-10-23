import React from 'react';
import Hero from '../components/Hero';
import { Target, Eye, Users, Heart } from 'lucide-react';

const teamMembers = [
    { name: 'Jane Doe', role: 'Founder & CEO', image: 'https://picsum.photos/seed/jane/400/400' },
    { name: 'John Smith', role: 'Lead Photographer', image: 'https://picsum.photos/seed/john/400/400' },
    { name: 'Emily White', role: 'Head of Videography', image: 'https://picsum.photos/seed/emily/400/400' },
    { name: 'Michael Brown', role: 'SEO & Marketing Strategist', image: 'https://picsum.photos/seed/michael/400/400' },
];

const values = [
    { icon: <Target className="h-10 w-10 text-brand-primary"/>, title: 'Our Mission', description: 'To empower brands by creating compelling visual narratives and impactful digital experiences that resonate with audiences and drive growth.' },
    { icon: <Eye className="h-10 w-10 text-brand-primary"/>, title: 'Our Vision', description: 'To be the leading creative partner for innovative businesses, known for our creativity, strategic approach, and unwavering commitment to client success.' },
    { icon: <Heart className="h-10 w-10 text-brand-primary"/>, title: 'Our Values', description: 'Creativity, Collaboration, Integrity, and Passion are at the core of everything we do. We build relationships based on trust and mutual respect.' }
];

const About: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="About SGVisuals"
                subtitle="We are the architects of your brand's digital story."
                imageUrl="https://picsum.photos/seed/about-hero/1920/1080"
            />
            
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid md:grid-cols-3 gap-8">
                        {values.map(v => (
                            <div key={v.title} className="bg-base-100 p-8 rounded-lg">
                                {v.icon}
                                <h3 className="text-2xl font-bold mt-6 mb-3">{v.title}</h3>
                                <p className="text-text-secondary">{v.description}</p>
                            </div>
                        ))}
                     </div>
                </div>
            </section>

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet Our Team</h2>
                    <p className="text-text-secondary max-w-2xl mx-auto mb-12">The creative minds behind our successful projects.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {teamMembers.map(member => (
                            <div key={member.name} className="group text-center">
                                <div className="overflow-hidden rounded-lg shadow-lg">
                                     <img src={member.image} alt={member.name} className="w-full h-auto object-cover aspect-square transform transition-transform duration-500 group-hover:scale-110" />
                                </div>
                                <h3 className="text-xl font-bold mt-6">{member.name}</h3>
                                <p className="text-brand-primary">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;