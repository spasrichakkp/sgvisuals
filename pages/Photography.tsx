import React from 'react';
import Hero from '../components/Hero';
import { CheckCircle } from 'lucide-react';

const features = [
    "Corporate & Headshot Photography",
    "Product & E-commerce Imagery",
    "Event & Conference Coverage",
    "Lifestyle & Brand Photography",
    "Architectural & Real Estate",
    "Professional Retouching & Editing"
];

const galleryImages = Array.from({ length: 6 }, (_, i) => `https://picsum.photos/seed/photo${i+1}/600/400`);

const Photography: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Photography Services"
                subtitle="Capturing moments that matter. Professional imagery that tells your brand's story with clarity and impact."
                imageUrl="https://picsum.photos/seed/photo-hero/1920/1080"
            />

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-4">A Picture is Worth a Thousand Words</h2>
                            <p className="text-text-secondary mb-6">At SGVisuals, we believe professional photography is an essential asset for any brand. Our experienced photographers use state-of-the-art equipment and creative techniques to produce images that are not only beautiful but also strategically aligned with your marketing goals. From crisp product shots to authentic lifestyle photos, we deliver visuals that make a lasting impression.</p>
                            <ul className="space-y-3">
                                {features.map(feature => (
                                    <li key={feature} className="flex items-center">
                                        <CheckCircle className="h-5 w-5 text-brand-primary mr-3 flex-shrink-0"/>
                                        <span className="text-text-secondary">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-lg overflow-hidden">
                            <img src="https://picsum.photos/seed/photographer/800/600" alt="Photographer in action" className="w-full h-full object-cover"/>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-20 bg-base-200">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-12">Our Photography Work</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {galleryImages.map((src, index) => (
                             <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                                <img src={src} alt={`Gallery image ${index + 1}`} className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-110"/>
                             </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Photography;