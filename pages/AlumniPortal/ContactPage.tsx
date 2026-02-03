import React from 'react';
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Mail, MapPin, Phone } from "lucide-react";

const ContactPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <ScrollProgress />
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-24 max-w-5xl">
                <div className="grid md:grid-cols-2 gap-12">
                    <div>
                        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-6">Contact Us</h1>
                        <p className="text-xl text-text-secondary leading-relaxed mb-8">
                            We'd love to hear from you. Whether you have questions about the Heritage Book, the anniversary events, or just want to reconnect.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg font-medium text-primary mb-1">Visit Us</h3>
                                    <p className="text-text-secondary">
                                        St. Joseph's School<br />
                                        [Address Line 1]<br />
                                        [City, State, Zip]
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg font-medium text-primary mb-1">Email Us</h3>
                                    <p className="text-text-secondary">
                                        alumni@stjoseph.edu<br />
                                        info@stjoseph.edu
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-serif text-lg font-medium text-primary mb-1">Call Us</h3>
                                    <p className="text-text-secondary">
                                        +91 123 456 7890
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-surface p-8 rounded-2xl border border-border shadow-sm">
                        <h3 className="font-serif text-2xl text-primary mb-6">Send a Message</h3>
                        <form className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-1">Name</label>
                                <input type="text" id="name" className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Your Name" />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-1">Email</label>
                                <input type="email" id="email" className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-1">Message</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="submit" className="w-full py-3 px-6 bg-primary text-white font-medium rounded-lg hover:bg-primary/90 transition-colors">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ContactPage;
