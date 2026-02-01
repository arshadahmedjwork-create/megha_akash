
import React, { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { AlumniSubmission, ReviewStatus } from '../../../types';
import { INSTITUTION_OPTIONS } from '../../../constants';
import { XIcon } from '../../../components/Icons';
import { supabase } from '../../../services/supabaseClient';

interface SubmissionDetailModalProps {
    submission: AlumniSubmission;
    onClose: () => void;
    onSave: (submission: AlumniSubmission) => void;
}

// Moved outside to prevent re-creation on render
const DetailItem: React.FC<{ label: string, value: React.ReactNode }> = ({ label, value }) => (
    <div>
        <dt className="text-sm font-medium text-slate-500">{label}</dt>
        <dd className="mt-1 text-sm text-slate-900">{value}</dd>
    </div>
);

const SubmissionDetailModal: React.FC<SubmissionDetailModalProps> = ({ submission, onClose, onSave }) => {
    const [adminNotes, setAdminNotes] = useState(submission.adminNotes || '');
    const [reviewStatus, setReviewStatus] = useState(submission.reviewStatus);
    const [audioSignedUrl, setAudioSignedUrl] = useState<string | null>(null);
    const [isLoadingMedia, setIsLoadingMedia] = useState(false);

    useEffect(() => {
        // Add/remove class to body to prevent scrolling when modal is open
        document.body.classList.add('overflow-hidden');

        // Load signed URLs for audio
        loadMediaSignedUrls();

        return () => {
            document.body.classList.remove('overflow-hidden');
        };
    }, []);

    const loadMediaSignedUrls = async () => {
        const paths: string[] = [];

        if (submission.audioFileUrl) {
            paths.push(submission.audioFileUrl);
        }

        if (paths.length === 0) return;

        setIsLoadingMedia(true);

        try {
            const { data: sessionData } = await supabase.auth.getSession();
            const token = sessionData.session?.access_token;

            if (!token) {
                console.error('No auth token available');
                return;
            }

            const response = await fetch(
                `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/get-media-signed-url`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`,
                    },
                    body: JSON.stringify({ paths, expiresIn: 3600 }), // 1 hour expiry
                }
            );

            if (!response.ok) {
                throw new Error('Failed to get signed URLs');
            }

            const data = await response.json();

            if (submission.audioFileUrl && data.signedUrls[submission.audioFileUrl]) {
                setAudioSignedUrl(data.signedUrls[submission.audioFileUrl]);
            }

        } catch (error) {
            console.error('Failed to load media signed URLs:', error);
        } finally {
            setIsLoadingMedia(false);
        }
    };

    const handleSave = () => {
        onSave({ ...submission, adminNotes, reviewStatus });
    };

    const handleDownload = async () => {
        try {
            const { data: sessionData } = await supabase.auth.getSession();
            const token = sessionData.session?.access_token;

            if (!token) {
                alert('Not authenticated');
                return;
            }

            const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
            const url = `${supabaseUrl}/functions/v1/export-single-submission?id=${submission.id}`;

            console.log('Fetching submission data...');

            const response = await fetch(url, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'apikey': import.meta.env.VITE_SUPABASE_ANON_KEY,
                },
            });

            if (!response.ok) {
                const errorText = await response.text();
                // Try to parse error as JSON if possible
                try {
                    const errorJson = JSON.parse(errorText);
                    console.error('Download failed:', errorJson);
                    throw new Error(errorJson.error || errorJson.details || errorText);
                } catch (e) {
                    console.error('Download failed (text):', errorText);
                    throw new Error(`Download failed: ${response.status} ${response.statusText}`);
                }
            }

            // Handle ZIP download
            const blob = await response.blob();
            const downloadUrl = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = downloadUrl;

            // Try to get filename from header or construct fallback
            const contentDisposition = response.headers.get('content-disposition');
            let filename = `${submission.rollNumber}_${submission.fullName}.zip`;

            if (contentDisposition) {
                const match = contentDisposition.match(/filename="?([^"]+)"?/);
                if (match && match[1]) {
                    filename = match[1];
                }
            }

            a.download = filename;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(downloadUrl);
            document.body.removeChild(a);

            // alert('Download started!');

            toast.success('ZIP file downloaded successfully');
        } catch (error) {
            console.error('Download error:', error);
            toast.error(`Failed to download submission: ${error instanceof Error ? error.message : 'Unknown error'}`);
        }
    };

    const institutionLabel = INSTITUTION_OPTIONS.find(opt => opt.value === submission.institution)?.label || submission.institution;

    return (
        <div
            className="fixed inset-0 bg-black bg-opacity-60 z-40 flex items-center justify-center p-4"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="bg-white rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto transform transition-all"
                onClick={e => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex justify-between items-center z-10">
                    <h2 id="modal-title" className="text-xl font-bold text-slate-800">Submission Details</h2>
                    <div className="flex items-center space-x-2">
                        <button
                            onClick={handleDownload}
                            className="flex items-center space-x-2 px-4 py-2 bg-[#556B2F] text-white rounded-lg hover:bg-[#3A4630] transition-colors text-sm font-medium"
                            title="Download as ZIP"
                        >
                            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            <span>Download ZIP</span>
                        </button>
                        <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600">
                            <XIcon className="h-6 w-6" />
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4 text-sm">
                        <DetailItem label="Full Name" value={submission.fullName} />
                        <DetailItem label="Email" value={<a href={`mailto:${submission.email}`} className="text-[#556B2F] hover:underline">{submission.email}</a>} />
                        {submission.instagram ? (
                            <DetailItem label="Instagram" value={
                                <a href={submission.instagram} target="_blank" rel="noopener noreferrer" className="text-[#556B2F] hover:underline flex items-center gap-1">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                        <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468 4.66c.636-.247 1.363-.416 2.427-.465C8.901 4.134 9.256 4.122 12 4.122c2.72 0 3.256.011 4.066.038 1.13.034 1.74.15 2.181.331.57.234 1.05.514 1.528.992.479.479.758.959.992 1.528.17.442.296 1.01.332 2.181.027.81.042 1.353.042 4.066 0 2.713-.015 3.256-.042 4.066-.036 1.17-.162 1.74-.332 2.181-.234.57-.514 1.05-.992 1.528-.479.479-.959.758-1.528.992-.44.172-1.05.299-2.22.335-.853.027-1.33.042-4.18.042-2.85 0-3.328-.015-4.18-.042-1.17-.036-1.78-.163-2.22-.335-.569-.234-1.05-.514-1.528-.992-.479-.479-.758-.959-.992-1.528-.172-.441-.299-1.05-.335-2.22-.027-.853-.042-1.33-.042-4.18.042-2.85.015-3.328.042-4.18.036-1.17.163-1.78.335-2.22.234-.569.514-1.05.992-1.528.479-.479.959-.758 1.528-.992.441-.172 1.05-.299 2.22-.335.853-.027 1.33-.042 4.18-.042z" clipRule="evenodd" />
                                    </svg>
                                    View Profile
                                </a>
                            } />
                        ) : (
                            <DetailItem label="Instagram" value="-" />
                        )}
                        <DetailItem label="Institution" value={institutionLabel} />
                        <DetailItem label="Batch Year" value={submission.batchYear} />
                        {submission.designation && <DetailItem label="Designation" value={submission.designation} />}
                        {submission.workPlace && <DetailItem label="Work Place" value={submission.workPlace} />}
                        {submission.country && <DetailItem label="Country" value={submission.country} />}
                        {submission.region && <DetailItem label="Region" value={submission.region} />}
                        <DetailItem label="Submitted On" value={new Date(submission.createdAt).toLocaleString()} />
                    </div>

                    {submission.messageText && (
                        <div>
                            <h3 className="text-base font-semibold text-slate-700 mb-2">Message</h3>
                            <blockquote className="p-4 bg-slate-50 border-l-4 border-slate-300 text-slate-600 rounded-r-md">
                                {submission.messageText}
                            </blockquote>
                        </div>
                    )}

                    {submission.audioFileUrl && (
                        <div>
                            <h3 className="text-base font-semibold text-slate-700 mb-2">🎵 Voice Note</h3>
                            {isLoadingMedia ? (
                                <div className="flex items-center justify-center p-4 bg-slate-50 rounded-lg">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#556B2F]"></div>
                                    <span className="ml-3 text-slate-600">Loading audio...</span>
                                </div>
                            ) : audioSignedUrl ? (
                                <audio controls src={audioSignedUrl} className="w-full" preload="metadata">
                                    Your browser does not support the audio element.
                                </audio>
                            ) : (
                                <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                                    Failed to load audio file
                                </div>
                            )}
                        </div>
                    )}


                    {submission.imageFileUrls && submission.imageFileUrls.length > 0 && (
                        <div>
                            <h3 className="text-base font-semibold text-slate-700 mb-2">Images</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {submission.imageFileUrls.map((url, index) => (
                                    <a key={index} href={url} target="_blank" rel="noopener noreferrer">
                                        <img src={url} alt={`submission ${index + 1}`} className="rounded-lg object-cover h-40 w-full hover:opacity-80 transition-opacity" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="border-t border-slate-200 pt-6 space-y-4">
                        <div>
                            <label htmlFor="reviewStatus" className="block text-base font-semibold text-slate-700 mb-2">Review Status</label>
                            <select
                                id="reviewStatus"
                                value={reviewStatus}
                                onChange={(e) => setReviewStatus(e.target.value as ReviewStatus)}
                                className="w-full sm:w-1/2 px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] transition"
                            >
                                {Object.values(ReviewStatus).map(status => (
                                    <option key={status} value={status}>{status.charAt(0).toUpperCase() + status.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="adminNotes" className="block text-base font-semibold text-slate-700 mb-2">Admin Notes</label>
                            <textarea
                                id="adminNotes"
                                rows={4}
                                value={adminNotes}
                                onChange={(e) => setAdminNotes(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] transition"
                                placeholder="Add internal notes here..."
                            />
                        </div>
                    </div>
                </div>

                <div className="sticky bottom-0 bg-slate-50 border-t border-slate-200 px-6 py-4 flex justify-end space-x-3">
                    <button onClick={onClose} className="px-4 py-2 border border-slate-300 text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50">Cancel</button>
                    <button onClick={handleSave} className="px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-[#556B2F] hover:bg-[#3A4630]">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

export default SubmissionDetailModal;
