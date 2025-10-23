import React from 'react';
import Hero from '../components/Hero';
import { Users, BarChart, MessageSquare, Edit3, CheckCircle } from 'lucide-react';

const services = [
    { icon: <Edit3 className="h-10 w-10 text-brand-primary"/>, title: "Content Creation", description: "Crafting engaging posts, stories, and visuals tailored to each platform." },
    { icon: <BarChart className="h-10 w-10 text-brand-primary"/>, title: "Strategy & Planning", description: "Developing a data-driven social media roadmap to achieve your goals." },
    { icon: <Users className="h-10 w-10 text-brand-primary"/>, title: "Community Management", description: "Interacting with your audience, building relationships and brand loyalty." },
    { icon: <MessageSquare className="h-10 w-10 text-brand-primary"/>, title: "Paid Advertising", description: "Running targeted ad campaigns to reach new customers and drive conversions." }
];

const SocialMedia: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Social Media Management"
                subtitle="Building vibrant online communities and driving engagement for your brand."
                imageUrl="https://picsum.photos/seed/social-hero/1920/1080"
            />
            
            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Connect and Convert</h2>
                            <p className="text-text-secondary mb-6">A strong social media presence is crucial in today's digital landscape. We go beyond just posting content. Our team develops comprehensive social media strategies that foster community, increase brand awareness, and drive measurable results. We manage your channels, create compelling content, and engage with your followers, so you can focus on running your business.</p>
                             <ul className="space-y-3">
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Increase Brand Awareness & Reach</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Generate Leads & Sales</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Build a Loyal Community</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Provide Excellent Customer Service</span></li>
                            </ul>
                        </div>
                        <div className="rounded-lg overflow-hidden">
                            <img src="https://picsum.photos/seed/social-strategy/800/600" alt="Social Media Strategy" className="w-full h-full object-cover"/>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Approach</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map(s => (
                            <div key={s.title} className="bg-base-100 p-8 rounded-lg">
                                {s.icon}
                                <h3 className="text-xl font-bold my-6">{s.title}</h3>
                                <p className="text-text-secondary">{s.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SocialMedia;