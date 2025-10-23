import React, { useState, useMemo } from 'react';
import Hero from '../components/Hero';

type Category = 'All' | 'Photography' | 'Videography' | 'Social Media';

const portfolioItems = [
    { id: 1, title: 'Corporate Headshots', category: 'Photography', image: 'https://picsum.photos/seed/p1/600/400' },
    { id: 2, title: 'Brand Story Video', category: 'Videography', image: 'https://picsum.photos/seed/p2/600/400' },
    { id: 3, title: 'Instagram Campaign', category: 'Social Media', image: 'https://picsum.photos/seed/p3/600/400' },
    { id: 4, title: 'Product Photography', category: 'Photography', image: 'https://picsum.photos/seed/p4/600/400' },
    { id: 5, title: 'Event Highlights Reel', category: 'Videography', image: 'https://picsum.photos/seed/p5/600/400' },
    { id: 6, title: 'Real Estate Shoot', category: 'Photography', image: 'https://picsum.photos/seed/p6/600/400' },
    { id: 7, title: 'Promotional Teaser', category: 'Videography', image: 'https://picsum.photos/seed/p7/600/400' },
    { id: 8, 'title': 'Lifestyle Brand Content', category: 'Social Media', image: 'https://picsum.photos/seed/p8/600/400' },
];

const Portfolio: React.FC = () => {
    const [filter, setFilter] = useState<Category>('All');
    
    const filteredItems = useMemo(() => 
        filter === 'All' 
        ? portfolioItems 
        : portfolioItems.filter(item => item.category === filter),
    [filter]);
    
    const categories: Category[] = ['All', 'Photography', 'Videography', 'Social Media'];

    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Our Work"
                subtitle="A selection of our favorite projects that showcase our passion for creativity and results."
                imageUrl="https://picsum.photos/seed/portfolio-hero/1920/1080"
            />
            
            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Filter Buttons */}
                    <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-5 py-2 text-sm font-semibold rounded-md transition-colors duration-300 ${
                                    filter === cat ? 'bg-brand-primary text-white' : 'bg-base-200 text-text-secondary hover:bg-base-300'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Gallery */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredItems.map(item => (
                            <div key={item.id} className="group relative overflow-hidden rounded-lg shadow-lg cursor-pointer aspect-[4/3]">
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110"/>
                                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                                    <h3 className="text-xl font-bold text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{item.title}</h3>
                                    <p className="text-brand-primary transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">{item.category}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Portfolio;