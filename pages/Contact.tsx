import React from 'react';
import Hero from '../components/Hero';
import ContactForm from '../components/ContactForm';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
    return (
        <div className="animate-fadeIn">
            <Hero 
                title="Contact Us"
                subtitle="We'd love to hear from you. Let's start a conversation about your next project."
                imageUrl="https://picsum.photos/seed/contact-hero/1920/1080"
            />

            <section className="py-20 bg-base-100">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-12 bg-base-200 p-8 rounded-lg">
                        {/* Contact Info */}
                        <div className="md:col-span-2">
                            <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                            <p className="text-text-secondary mb-8">Have a question or want to discuss a project? Fill out the form or contact us through the details below.</p>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                    <MapPin className="h-6 w-6 text-brand-primary mt-1 flex-shrink-0"/>
                                    <div>
                                        <h3 className="font-semibold text-text-primary">Our Office</h3>
                                        <p className="text-text-secondary">123 Creative Lane, New York, NY 10001</p>
                                    </div>
                                </div>
                                 <div className="flex items-start space-x-4">
                                    <Mail className="h-6 w-6 text-brand-primary mt-1 flex-shrink-0"/>
                                    <div>
                                        <h3 className="font-semibold text-text-primary">Email Us</h3>
                                        <a href="mailto:contact@sgvisuals.com" className="text-text-secondary hover:text-brand-primary transition-colors">contact@sgvisuals.com</a>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-4">
                                    <Phone className="h-6 w-6 text-brand-primary mt-1 flex-shrink-0"/>
                                    <div>
                                        <h3 className="font-semibold text-text-primary">Call Us</h3>
                                        <a href="tel:5551234567" className="text-text-secondary hover:text-brand-primary transition-colors">(555) 123-4567</a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="md:col-span-3">
                            <ContactForm />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;