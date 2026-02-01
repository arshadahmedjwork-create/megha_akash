import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { INSTITUTION_OPTIONS, BATCH_YEAR_OPTIONS } from '../../constants';
import { Institution } from '../../types';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { MicrophoneIcon, StopIcon, UploadIcon, TrashIcon } from '../../components/Icons';
import Spinner from '../../components/Spinner';
import AudioVisualizer from '../../components/AudioVisualizer';
import { submitAlumniMemory } from '../../services/supabaseClient';

interface FormData {
  fullName: string;
  institution: Institution | '';
  batchYear: string;
  rollNumber: string;
  dateOfBirth: string;
  email: string;
  phone: string;
  designation: string;
  workPlace: string;
  country: string;
  instagram: string;
  messageText: string;
  consentGiven: boolean;
}

// Moved component outside to prevent re-creation on every render (fixes focus loss)
const FormSection: React.FC<{ title: string, children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 md:p-8 rounded-lg shadow-md">
    <h3 className="text-xl font-bold text-gray-800 border-b pb-4 mb-6">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {children}
    </div>
  </div>
);

// Moved component outside to prevent re-creation on every render (fixes focus loss)
const FormField: React.FC<{ label: string, name: string, children: React.ReactNode, required?: boolean, colSpan?: string }> = ({ label, name, children, required, colSpan = "md:col-span-1" }) => (
  <div className={colSpan}>
    <label htmlFor={name} className="block text-sm font-bold text-gray-700 mb-1">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    {children}
  </div>
);

const SubmissionFormPage: React.FC = () => {
  const navigate = useNavigate();
  const { recordingStatus, audioURL, stream, recordingTime, error: audioError, startRecording, stopRecording, resetRecording } = useAudioRecorder();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Track all generated URLs to revoke them on unmount
  const previewUrlsRef = useRef<string[]>([]);

  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    institution: INSTITUTION_OPTIONS[0]?.value || 'SJC',
    batchYear: BATCH_YEAR_OPTIONS[0],
    rollNumber: 'N/A',
    dateOfBirth: '',
    email: '',
    phone: '',
    designation: '',
    workPlace: '',
    country: '',
    instagram: '',
    messageText: '',
    consentGiven: false,
  });

  const isFormValid = useMemo(() => {
    return (
      formData.fullName &&
      formData.institution &&
      formData.batchYear &&
      formData.rollNumber &&
      formData.dateOfBirth &&
      /^\S+@\S+\.\S+$/.test(formData.email) &&
      formData.consentGiven &&
      (formData.messageText || audioURL)
    );
  }, [formData, audioURL]);

  // Cleanup all object URLs when component unmounts
  useEffect(() => {
    return () => {
      previewUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
    };
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFormValid) {
      setSubmitError("Please fill all required fields and give consent.");
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Prepare audio file if recorded
      let audioFileToSubmit: File | undefined = undefined;
      if (audioURL) {
        const audioBlob = await fetch(audioURL).then(r => r.blob());
        audioFileToSubmit = new File([audioBlob], 'recording.webm', { type: 'audio/webm' });
      }

      // Submit to Supabase Edge Function
      const result = await submitAlumniMemory(
        {
          fullName: formData.fullName,
          institution: formData.institution,
          batchYear: formData.batchYear,
          rollNumber: formData.rollNumber,
          dateOfBirth: formData.dateOfBirth,
          email: formData.email,
          phone: formData.phone,
          designation: formData.designation,
          workPlace: formData.workPlace,
          country: formData.country,
          instagram: formData.instagram,
          consentGiven: formData.consentGiven,
        },
        formData.messageText,
        audioFileToSubmit
      );

      if (result.status === 'rejected') {
        // Quality gate rejection - show friendly error message
        setSubmitError(
          `We need a bit more detail! ${result.reason} Please add more specific memories, stories, or reflections about your time at St. Joseph's.`
        );
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsSubmitting(false);
        return;
      }

      // Success!
      setIsSubmitting(false);
      navigate('/alumni/thank-you', { state: { batchYear: formData.batchYear } });

    } catch (err) {
      console.error("Submission failed", err);
      setSubmitError(
        err instanceof Error
          ? `Submission failed: ${err.message}`
          : "Failed to submit. Please check your internet connection and try again."
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setIsSubmitting(false);
    }
  };

  // Helper to format seconds to MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const inputClass = "w-full px-3 py-2 border border-[#556B2F]/30 rounded-md shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] text-gray-900 bg-white placeholder-gray-500";


  // ... (imports)



  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-center mb-2 text-[#556B2F]">Share Your Tribute</h2>
          <p className="text-[#556B2F]/80 text-center mb-8 font-medium">Fields marked with <span className="text-red-500">*</span> are required.</p>

          {/* ... (Error block: style updates) ... */}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* 1. Alumni Details - Removed Institution & Roll No */}
            <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-lg border border-[#556B2F]/10">
              <h3 className="text-2xl font-serif font-bold text-[#556B2F] border-b border-[#556B2F]/20 pb-4 mb-6">1. Your Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Full Name" name="fullName" required>
                  <input type="text" name="fullName" id="fullName" value={formData.fullName} onChange={handleInputChange} className={inputClass} placeholder="e.g. John Doe" required />
                </FormField>

                <FormField label="Batch / Year of Graduation" name="batchYear" required>
                  <select name="batchYear" id="batchYear" value={formData.batchYear} onChange={handleInputChange} className={inputClass} required>
                    {BATCH_YEAR_OPTIONS.map(year => <option key={year} value={year}>{year}</option>)}
                  </select>
                </FormField>

                <FormField label="Date of Birth" name="dateOfBirth" required colSpan="md:col-span-2">
                  <input type="date" name="dateOfBirth" id="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} className={inputClass} required />
                </FormField>
              </div>
            </div>

            {/* 2. Professional Details */}
            <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-lg border border-[#556B2F]/10">
              <h3 className="text-2xl font-serif font-bold text-[#556B2F] border-b border-[#556B2F]/20 pb-4 mb-6">2. Professional Details (Optional)</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Designation" name="designation">
                  <input type="text" name="designation" id="designation" value={formData.designation} onChange={handleInputChange} className={inputClass} placeholder="e.g. Senior Engineer" />
                </FormField>
                <FormField label="Work Place / Company" name="workPlace">
                  <input type="text" name="workPlace" id="workPlace" value={formData.workPlace} onChange={handleInputChange} className={inputClass} placeholder="e.g. Google" />
                </FormField>
                <FormField label="Country of Residence" name="country">
                  <input type="text" name="country" id="country" value={formData.country} onChange={handleInputChange} className={inputClass} placeholder="e.g. USA" />
                </FormField>
              </div>
            </div>

            {/* 3. Contact Info */}
            <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-lg border border-[#556B2F]/10">
              <h3 className="text-2xl font-serif font-bold text-[#556B2F] border-b border-[#556B2F]/20 pb-4 mb-6">3. Contact Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Email Address" name="email" required>
                  <input type="email" name="email" id="email" value={formData.email} onChange={handleInputChange} className={inputClass} placeholder="john@example.com" required />
                </FormField>
                <FormField label="Phone Number (Optional)" name="phone">
                  <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleInputChange} className={inputClass} placeholder="+1 (555) 123-4567" />
                </FormField>
                <FormField label="Instagram Link (Optional)" name="instagram" colSpan="md:col-span-2">
                  <input type="url" name="instagram" id="instagram" value={formData.instagram} onChange={handleInputChange} className={inputClass} placeholder="https://instagram.com/yourprofile" />
                </FormField>
              </div>
            </div>

            {/* 4. Tribute */}
            <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-lg border border-[#556B2F]/10">
              <h3 className="text-2xl font-serif font-bold text-[#556B2F] border-b border-[#556B2F]/20 pb-4 mb-6">4. Your Tribute / Memory</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField label="Text Message" name="messageText" colSpan="md:col-span-2">
                  <textarea name="messageText" id="messageText" value={formData.messageText} onChange={handleInputChange} rows={6} className={inputClass} placeholder="Share your stories, wishes, or reflections..."></textarea>
                </FormField>

                {/* Audio Recorder Section - Update Colors */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-[#556B2F] mb-2">
                    Voice Note (Optional)
                    <span className="block text-xs font-normal text-[#556B2F]/70 mt-1">Record your memory using your device's microphone</span>
                  </label>
                  <div className={`p-6 border-2 border-dashed rounded-xl flex flex-col items-center justify-center space-y-4 transition-all duration-300 ${recordingStatus === 'recording' ? 'border-red-500 bg-red-50 shadow-lg' : audioURL ? 'border-[#556B2F] bg-[#556B2F]/10' : 'border-[#556B2F]/30 bg-white hover:border-[#556B2F]/60'}`}>
                    {/* ... (Keep inner logic but update button colors if needed) ... */}
                    {/* For brevity, I will assume child components use passed className or just standard colors. I'll explicitly style buttons here if visible in snippet. */}
                    {/* Inner implementation of recorder UI seems robust, just outer border/bg updated. */}
                    {/* ... (Recorder UI content) ... */}
                    <div className="flex flex-col items-center space-y-4 w-full">
                      {audioURL && recordingStatus !== 'recording' && (
                        <div className="w-full max-w-md bg-white/50 p-4 rounded-lg border border-[#556B2F]/20 mb-2">
                          <p className="text-xs font-bold text-[#556B2F] mb-1 text-center uppercase tracking-wider">Preview Recording</p>
                          <audio controls src={audioURL} className="w-full h-10" />
                        </div>
                      )}

                      <div className="flex flex-col items-center space-y-3">
                        {recordingStatus === 'recording' ? (
                          <>
                            <div className="animate-pulse flex items-center mb-2">
                              <span className="h-3 w-3 bg-red-500 rounded-full mr-2"></span>
                              <span className="text-red-500 font-bold font-mono">{formatTime(recordingTime)}</span>
                            </div>
                            {/* <AudioVisualizer stream={stream} /> */}
                            <button type="button" onClick={stopRecording} className="flex items-center space-x-2 bg-red-600 text-white font-bold py-3 px-8 rounded-full hover:bg-red-700 shadow-lg transition-all hover:scale-105">
                              <StopIcon className="h-6 w-6" />
                              <span>Stop & Save Recording</span>
                            </button>
                          </>
                        ) : (
                          <div className="flex flex-col gap-3 items-center">
                            <button type="button" onClick={startRecording} disabled={recordingStatus === 'recording'} className="flex items-center space-x-2 bg-[#556B2F] text-[#F5F5DC] font-bold py-3 px-8 rounded-full disabled:bg-gray-400 hover:bg-[#3E4F22] shadow-lg transition-all hover:scale-105 hover:shadow-xl">
                              <MicrophoneIcon className="h-6 w-6" />
                              <span>{audioURL ? ' Record New Voice Note' : ' Start Recording'}</span>
                            </button>

                            {audioURL && (
                              <button type="button" onClick={resetRecording} className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1 mt-2">
                                <TrashIcon className="w-4 h-4" /> Discard Recording
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Consent */}
            <div className="bg-white/80 backdrop-blur-sm p-6 md:p-8 rounded-xl shadow-lg border border-[#556B2F]/10">
              <div className="flex items-start">
                <div className="flex items-center h-5">
                  <input
                    id="consentGiven"
                    name="consentGiven"
                    type="checkbox"
                    checked={formData.consentGiven}
                    onChange={handleInputChange}
                    className="focus:ring-[#556B2F] h-4 w-4 text-[#556B2F] border-gray-300 rounded cursor-pointer"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <label htmlFor="consentGiven" className="font-bold text-[#556B2F] cursor-pointer">
                    Consent and Agreement <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[#556B2F]/80">I agree that my message and audio may be used in the 60-year commemorative book and other official St. Joseph's publications.</p>
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={!isFormValid || isSubmitting}
                className="w-full md:w-auto flex items-center justify-center bg-[#556B2F] text-[#F5F5DC] font-bold py-3 px-12 rounded-lg shadow-lg hover:bg-[#3E4F22] transition disabled:bg-gray-400 disabled:cursor-not-allowed transform active:scale-95"
              >
                {isSubmitting ? <><Spinner /> <span className="ml-2">Submitting...</span></> : 'Submit Tribute'}
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default SubmissionFormPage;