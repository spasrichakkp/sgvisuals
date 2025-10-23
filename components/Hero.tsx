import React from 'react';

interface HeroProps {
    title: string;
    subtitle: string;
    imageUrl?: string;
    children?: React.ReactNode;
}

const Hero: React.FC<HeroProps> = ({ title, subtitle, imageUrl, children }) => {
    const backgroundStyle = imageUrl 
        ? { backgroundImage: `linear-gradient(rgba(10, 10, 10, 0.7), rgba(10, 10, 10, 0.7)), url(${imageUrl})` } 
        : {};

    return (
        <div 
            className="relative bg-base-100 bg-cover bg-center bg-no-repeat" 
            style={backgroundStyle}
        >
            <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40 text-center">
                <h1 className="text-4xl md:text-7xl font-extrabold text-text-primary tracking-tight mb-4">{title}</h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-text-secondary">{subtitle}</p>
                {children && <div className="mt-8">{children}</div>}
            </div>
        </div>
    );
};

export default Hero;