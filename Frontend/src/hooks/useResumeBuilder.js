import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { saveResume, resetResume } from '../store/resumeSlice';
import { saveResumeToDB } from '../services/api';

/**
 * Convenience hook used in the builder page.
 * Provides save, reset, and download PDF actions with loading state.
 */
export default function useResumeBuilder() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { current, isRewriting } = useSelector(s => s.resume);
  const { token } = useSelector(s => s.user);

  const handleSave = async () => {
    dispatch(saveResume()); // Save to Redux (local)
    try {
      if (token) await saveResumeToDB(current); // Persist to DB if logged in
    } catch (e) {
      console.warn('Could not sync to server:', e.message);
    }
  };

  const handleReset = () => {
    if (window.confirm('Start a new resume? Current changes will be lost.')) {
      dispatch(resetResume());
    }
  };

  const handleDownloadPDF = async () => {
    const { downloadPDF } = await import('../services/api');
    try {
      await downloadPDF(current);
    } catch (e) {
      alert('PDF generation failed. Please try again.');
    }
  };

  const handleGoToDashboard = () => navigate('/dashboard');

  const isReady =
    current.personal?.name?.trim() &&
    current.personal?.email?.trim();

  return {
    resume: current,
    isRewriting,
    isReady,
    handleSave,
    handleReset,
    handleDownloadPDF,
    handleGoToDashboard,
  };
}