import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, link }) => {
    return (
        <Link to={link} className="block group">
            <div className="bg-base-200 p-8 rounded-lg h-full transition-all duration-300 border border-transparent hover:border-brand-primary hover:-translate-y-2">
                <div className="mb-6">{icon}</div>
                <h3 className="text-xl font-bold text-text-primary mb-3">{title}</h3>
                <p className="text-text-secondary mb-6 text-sm leading-relaxed">{description}</p>
                <div className="inline-flex items-center font-semibold text-brand-primary text-sm">
                    Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
            </div>
        </Link>
    );
};

export default ServiceCard;