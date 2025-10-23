import React from 'react';
import Hero from '../components/Hero';
import { ArrowRight } from 'lucide-react';

const blogPosts = [
    { id: 1, title: "5 Tips for Stunning Product Photography", date: "October 26, 2023", excerpt: "Learn how to make your products shine with these simple yet effective photography tips.", image: "https://picsum.photos/seed/blog1/600/400", category: "Photography" },
    { id: 2, title: "The Power of Video Marketing in 2023", date: "October 22, 2023", excerpt: "Discover why video content is a must-have in your marketing strategy and how to get started.", image: "https://picsum.photos/seed/blog2/600/400", category: "Videography" },
    { id: 3, title: "SEO Basics: A Beginner's Guide", date: "October 18, 2023", excerpt: "Demystifying SEO. Our guide breaks down the essentials for improving your website's visibility.", image: "https://picsum.photos/seed/blog3/600/400", category: "SEO" },
    { id: 4, title: "Building an Engaging Social Media Presence", date: "October 15, 2023", excerpt: "Go beyond likes and followers. Learn how to build a real community around your brand online.", image: "https://picsum.photos/seed/blog4/600/400", category: "Social Media" },
    { id: 5, title: "Choosing the Right Lens for Your Photoshoot", date: "October 11, 2023", excerpt: "A deep dive into different camera lenses and how they can transform your photography.", image: "https://picsum.photos/seed/blog5/600/400", category: "Photography" },
    { id: 6, title: "How to Tell a Story in a 30-Second Video", date: "October 07, 2023", excerpt: "Master the art of short-form storytelling to captivate your audience on any platform.", image: "https://picsum.photos/seed/blog6/600/400", category: "Videography" },
];


const Blog: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Our Blog"
                subtitle="Insights, tips, and inspiration from the world of digital marketing and creative media."
                imageUrl="https://picsum.photos/seed/blog-hero/1920/1080"
            />
            
            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map(post => (
                             <div key={post.id} className="bg-base-200 rounded-lg shadow-lg overflow-hidden flex flex-col group transform transition-transform duration-300 hover:-translate-y-2">
                                <div className="overflow-hidden">
                                    <img src={post.image} alt={post.title} className="w-full h-52 object-cover transform transition-transform duration-500 group-hover:scale-110"/>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <p className="text-brand-primary text-sm font-semibold">{post.category}</p>
                                    <h3 className="text-xl font-bold mt-2 text-text-primary flex-grow group-hover:text-brand-primary transition-colors">{post.title}</h3>
                                    <p className="text-text-secondary mt-2 text-sm">{post.excerpt}</p>
                                    <div className="mt-4 pt-4 border-t border-base-300 flex justify-between items-center">
                                         <p className="text-sm text-text-secondary">{post.date}</p>
                                         <a href="#" className="inline-flex items-center font-bold text-sm text-brand-primary">
                                            Read More <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                         </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Blog;