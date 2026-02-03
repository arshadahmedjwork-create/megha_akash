import React from 'react';
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

const PrivacyPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <ScrollProgress />
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-24 max-w-4xl">
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-8">Privacy Policy</h1>

                <div className="prose prose-lg text-text-secondary max-w-none">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <h3>1. Introduction</h3>
                    <p>
                        St. Joseph's School ("we," "our," or "us") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website or submit your stories and memories.
                    </p>

                    <h3>2. Information We Collect</h3>
                    <p>
                        We may collect personal information such as your name, contact details, graduation year, and any stories, images, or messages you voluntarily submit to the 60th Anniversary Heritage Book project.
                    </p>

                    <h3>3. How We Use Your Information</h3>
                    <p>
                        The information you provide will be used for the purpose of compiling and publishing the Heritage Book, contacting you regarding your submission, and keeping you informed about the 60th Anniversary celebrations.
                    </p>

                    <h3>4. Sharing of Information</h3>
                    <p>
                        Your stories and name may be published in the Heritage Book and potentially on our official digital channels. We do not sell or share your personal contact information with third parties for marketing purposes.
                    </p>

                    <h3>5. Contact Us</h3>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us via the Contact page.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default PrivacyPage;
