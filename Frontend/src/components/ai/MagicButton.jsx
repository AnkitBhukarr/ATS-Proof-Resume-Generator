import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  setIsRewriting, setExtractedKeywords, setAtsScore, updateBullet,
} from '../../store/resumeSlice';
import { analyzeJD, rewriteBullet } from '../../services/api';

export default function MagicButton({ mode = 'rewrite', expId, bulletIdx, bulletText }) {
  const dispatch = useDispatch();
  const { isRewriting, jdText, extractedKeywords, current } = useSelector(s => s.resume);

  const handleAnalyze = async () => {
    if (!jdText.trim()) return alert('Paste a job description first.');
    dispatch(setIsRewriting(true));
    try {
      const { keywords } = await analyzeJD(jdText);
      dispatch(setExtractedKeywords(keywords));

      // Compute ATS score based on keyword matches
      const allText = [
        current.personal.summary,
        ...current.experience.flatMap(e => e.bullets),
        ...current.skills,
      ].join(' ').toLowerCase();

      const matched = keywords.filter(kw => allText.includes(kw.toLowerCase()));
      const score = Math.round((matched.length / keywords.length) * 100);
      dispatch(setAtsScore({ score, matched }));
    } catch (e) {
      console.error(e);
    } finally {
      dispatch(setIsRewriting(false));
    }
  };

  const handleRewrite = async () => {
    if (!bulletText?.trim()) return;
    dispatch(setIsRewriting(true));
    try {
      const { rewritten } = await rewriteBullet({
        bullet: bulletText,
        keywords: extractedKeywords,
        role: current.experience.find(e => e.id === expId)?.role || '',
      });
      dispatch(updateBullet({ expId, bulletIdx, text: rewritten }));
    } catch (e) {
      console.error(e);
    } finally {
      dispatch(setIsRewriting(false));
    }
  };

  if (mode === 'analyze') {
    return (
      <button onClick={handleAnalyze} disabled={isRewriting} style={magicBtnStyle('#7F77DD')}>
        {isRewriting ? '✦ Analyzing...' : '✦ Analyze JD & Score Resume'}
      </button>
    );
  }

  return (
    <button
      onClick={handleRewrite}
      disabled={isRewriting || !bulletText?.trim()}
      title="AI rewrite — adds keywords from JD"
      style={{
        ...magicBtnStyle('#7F77DD'),
        padding: '3px 8px',
        fontSize: '11px',
        borderRadius: '6px',
      }}
    >
      {isRewriting ? '✦' : '✦ AI'}
    </button>
  );
}

function magicBtnStyle(color) {
  return {
    padding: '10px 20px',
    borderRadius: '10px',
    border: 'none',
    background: color,
    color: '#fff',
    fontSize: '14px',
    fontWeight: 500,
    cursor: 'pointer',
    fontFamily: 'var(--font-sans)',
    transition: 'opacity 0.15s',
    width: '100%',
  };
}