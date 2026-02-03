import React from 'react';
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";

const TermsPage: React.FC = () => {
    return (
        <div className="min-h-screen flex flex-col bg-background">
            <ScrollProgress />
            <Navbar />
            <main className="flex-1 container mx-auto px-4 py-24 max-w-4xl">
                <h1 className="font-display text-4xl md:text-5xl font-bold text-primary mb-8">Terms of Service</h1>

                <div className="prose prose-lg text-text-secondary max-w-none">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>

                    <h3>1. Agreement to Terms</h3>
                    <p>
                        By accessing our website and submitting content, you agree to these Terms of Service. If you do not agree, please do not use our services.
                    </p>

                    <h3>2. User Content</h3>
                    <p>
                        By submitting stories, photos, or other materials ("Content"), you grant St. Joseph's School a non-exclusive, royalty-free, perpetual, and worldwide license to use, reproduce, modify, adapt, publish, and display such Content in connection with the 60th Anniversary Heritage Book and related promotional materials.
                    </p>

                    <h3>3. User Representations</h3>
                    <p>
                        You represent and warrant that you own or have the necessary rights to the Content you submit and that its use by St. Joseph's School will not infringe upon the rights of any third party.
                    </p>

                    <h3>4. Changes to Terms</h3>
                    <p>
                        We reserve the right to modify these terms at any time. Continued use of the site constitutes acceptance of the modified terms.
                    </p>
                </div>
            </main>
        </div>
    );
};

export default TermsPage;
