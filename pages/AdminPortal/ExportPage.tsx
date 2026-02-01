import React, { useState, useEffect } from 'react';
import { getSubmissions, supabase } from '../../services/supabaseClient';
import { INSTITUTION_OPTIONS } from '../../constants';
import AdminNav from './components/AdminNav';
import Spinner from '../../components/Spinner';
import Tilt from 'react-parallax-tilt';

interface ExportPageProps {
  onLogout: () => void;
}

const ExportPage: React.FC<ExportPageProps> = ({ onLogout }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  // Filters
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [filterInstitution, setFilterInstitution] = useState<string>('');
  const [filterYear, setFilterYear] = useState<string>('');

  // Stats
  const [totalSubmissions, setTotalSubmissions] = useState(0);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setIsLoadingStats(true);
    try {
      const data = await getSubmissions();
      setTotalSubmissions(data.length);
    } catch (err: any) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setIsLoadingStats(false);
    }
  };

  const handleExport = async () => {
    setIsExporting(true);
    setError(null);
    setSuccess(null);

    try {
      // Get auth token
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;

      if (!token) {
        throw new Error('Not authenticated. Please log in again.');
      }

      // Build query params
      const params = new URLSearchParams();
      if (filterStatus) params.append('reviewStatus', filterStatus);
      if (filterInstitution) params.append('institution', filterInstitution);
      if (filterYear) params.append('batchYear', filterYear);

      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/export-submissions?${params.toString()}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.log('Export Error Data:', errorData); // DEBUG
        throw new Error(errorData.error || errorData.message || 'Export failed');
      }

      // Download the ZIP file
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `alumni-submissions-${new Date().toISOString().split('T')[0]}.zip`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(downloadUrl);
      document.body.removeChild(a);

      setSuccess('Export completed successfully! Check your downloads folder.');
    } catch (err: any) {
      console.error('Export failed:', err);
      setError(err.message || 'Failed to export submissions');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-background min-h-screen text-[#3E4F22]">
      <AdminNav onLogout={onLogout} />

      <main className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-serif text-[#3E4F22]">Export Submissions</h1>
          <p className="mt-1 text-sm text-[#556B2F]">
            Download submissions as a ZIP file with CSV and media files
          </p>
        </div>

        {/* Stats Card */}
        <div className="bg-white/80 backdrop-blur-sm shadow rounded-lg p-6 mb-6 border border-[#556B2F]/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-[#556B2F]">Total Submissions</p>
              {isLoadingStats ? (
                <div className="mt-1">
                  <Spinner />
                </div>
              ) : (
                <p className="text-3xl font-bold text-[#3E4F22]">{totalSubmissions}</p>
              )}
            </div>
            <div className="bg-[#556B2F]/10 rounded-full p-3">
              <svg
                className="w-8 h-8 text-[#556B2F]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-white/80 backdrop-blur-sm shadow rounded-lg p-6 mb-6 border border-[#556B2F]/20">
          <h2 className="text-xl font-semibold font-serif text-[#3E4F22] mb-4">Filter Options</h2>

          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-4 border border-red-200">
              <p className="text-sm text-red-800">{error}</p>
            </div>
          )}

          {success && (
            <div className="mb-4 rounded-md bg-green-50 p-4 border border-green-200">
              <p className="text-sm text-green-800">{success}</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-[#3E4F22]">
                Review Status
              </label>
              <select
                id="status"
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                disabled={isExporting}
                className="mt-1 block w-full px-3 py-2 border border-[#556B2F]/30 rounded-md shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] disabled:bg-gray-100 bg-white"
              >
                <option value="">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
                <option value="flagged">Flagged</option>
              </select>
            </div>

            <div>
              <label htmlFor="institution" className="block text-sm font-medium text-[#3E4F22]">
                Institution
              </label>
              <select
                id="institution"
                value={filterInstitution}
                onChange={(e) => setFilterInstitution(e.target.value)}
                disabled={isExporting}
                className="mt-1 block w-full px-3 py-2 border border-[#556B2F]/30 rounded-md shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] disabled:bg-gray-100 bg-white"
              >
                <option value="">All Institutions</option>
                {INSTITUTION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="year" className="block text-sm font-medium text-[#3E4F22]">
                Batch Year
              </label>
              <input
                type="text"
                id="year"
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                disabled={isExporting}
                placeholder="e.g., 2010"
                className="mt-1 block w-full px-3 py-2 border border-[#556B2F]/30 rounded-md shadow-sm focus:ring-[#556B2F] focus:border-[#556B2F] disabled:bg-gray-100 bg-white"
              />
            </div>

            <button
              onClick={handleExport}
              disabled={isExporting}
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-[#F5F5DC] bg-[#556B2F] hover:bg-[#3E4F22] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#556B2F] disabled:bg-[#556B2F]/50 disabled:cursor-not-allowed transition-colors"
            >
              {isExporting ? (
                <>
                  <Spinner />
                  <span className="ml-2">Exporting...</span>
                </>
              ) : (
                <>
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10"
                    />
                  </svg>
                  Export as ZIP
                </>
              )}
            </button>
          </div>
        </div>

        {/* Info Section with Vanilla Tilt */}
        <Tilt
          tiltMaxAngleX={15}
          tiltMaxAngleY={15}
          scale={1.02}
          transitionSpeed={400}
          className="Tilt"
        >
          <div className="bg-[#556B2F]/5 border border-[#556B2F]/20 rounded-lg p-6 shadow-md hover:shadow-lg transition-all">
            <h3 className="text-lg font-semibold font-serif text-[#3E4F22] mb-2">
              What's included in the export
            </h3>
            <ul className="space-y-2 text-sm text-[#556B2F]">
              <li>• <strong>submissions.csv</strong> - All submission data in CSV format</li>
              <li>• <strong>submission-[id]/</strong> - Folders for each submission containing:</li>
              <li className="ml-6">- message.txt - The memory text</li>
              <li className="ml-6">- audio.webm - Audio recording (if available)</li>
              <li className="ml-6">- video.mp4 - Video recording (if available)</li>
              <li className="mt-3">• All media files are downloaded from Supabase Storage</li>
              <li>• Files are streamed directly to ZIP without temp storage</li>
            </ul>
          </div>
        </Tilt>
      </main>
    </div>
  );
};

export default ExportPage;
