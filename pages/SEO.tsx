import React from 'react';
import Hero from '../components/Hero';
import { Search, FileText, Link as LinkIcon, BarChart, CheckCircle } from 'lucide-react';

const seoPillars = [
    { icon: <Search className="h-10 w-10 text-brand-primary"/>, title: "Keyword Research", description: "Identifying high-value keywords to target the right audience." },
    { icon: <FileText className="h-10 w-10 text-brand-primary"/>, title: "On-Page SEO", description: "Optimizing your site's content and structure for search engines." },
    { icon: <LinkIcon className="h-10 w-10 text-brand-primary"/>, title: "Off-Page SEO", description: "Building high-quality backlinks to increase your site's authority." },
    { icon: <BarChart className="h-10 w-10 text-brand-primary"/>, title: "Analytics & Reporting", description: "Tracking performance and providing transparent reports on your ROI." }
];

const SEO: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="SEO Services"
                subtitle="Climb the search rankings and drive organic traffic to your website."
                imageUrl="https://picsum.photos/seed/seo-hero/1920/1080"
            />

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="rounded-lg overflow-hidden order-last md:order-first">
                             <img src="https://picsum.photos/seed/seo-analytics/800/600" alt="SEO Analytics Dashboard" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold mb-4">Get Found by Your Customers</h2>
                            <p className="text-text-secondary mb-6">In a crowded online marketplace, visibility is everything. Our Search Engine Optimization (SEO) services are designed to improve your website's ranking in search engine results, making it easier for potential customers to find you. We use proven, white-hat techniques to deliver sustainable, long-term growth in organic traffic.</p>
                            <ul className="space-y-3">
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Higher Search Engine Rankings</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Increased Organic Website Traffic</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Better User Experience</span></li>
                                <li className="flex items-center"><CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/><span className="text-text-secondary">Improved Brand Credibility & Trust</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Core SEO Pillars</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {seoPillars.map(p => (
                            <div key={p.title} className="bg-base-100 p-8 rounded-lg">
                                {p.icon}
                                <h3 className="text-xl font-bold my-6">{p.title}</h3>
                                <p className="text-text-secondary">{p.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SEO;