import React, { useState } from 'react';

const ContactForm: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            if (name && email && message) {
                console.log({ name, email, message });
                setStatus('submitted');
                setName('');
                setEmail('');
                setMessage('');
            } else {
                setStatus('error');
            }
             setTimeout(() => setStatus('idle'), 3000);
        }, 1500);
    };
    
    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary">Full Name</label>
                <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="mt-1 block w-full bg-transparent border border-base-300 rounded-md shadow-sm py-3 px-4 text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors"
                />
            </div>
            <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary">Email Address</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="mt-1 block w-full bg-transparent border border-base-300 rounded-md shadow-sm py-3 px-4 text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors"
                />
            </div>
            <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary">Message</label>
                <textarea
                    id="message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="mt-1 block w-full bg-transparent border border-base-300 rounded-md shadow-sm py-3 px-4 text-text-primary focus:outline-none focus:ring-1 focus:ring-brand-primary focus:border-brand-primary transition-colors"
                />
            </div>
            <div>
                <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-primary hover:bg-brand-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-200 focus:ring-brand-primary disabled:bg-base-300 transition-colors"
                >
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
            </div>
            {status === 'submitted' && <p className="text-green-400">Thank you! Your message has been sent.</p>}
            {status === 'error' && <p className="text-red-400">Please fill out all fields.</p>}
        </form>
    );
};

export default ContactForm;