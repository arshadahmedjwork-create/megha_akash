
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './AlumniPortal/HomePage';
import SubmissionFormPage from './AlumniPortal/SubmissionFormPage';
import ThankYouPage from './AlumniPortal/ThankYouPage';
import PrivacyPage from './AlumniPortal/PrivacyPage';
import TermsPage from './AlumniPortal/TermsPage';
import ContactPage from './AlumniPortal/ContactPage';
import Footer from '../components/Footer';

const AlumniPortal: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/submit" element={<SubmissionFormPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default AlumniPortal;
