import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setAtsScore } from '../store/resumeSlice';

/**
 * Automatically recalculates the ATS score whenever the resume data
 * or extracted keywords change. Call this once near the top of SplitLayout.
 */
export default function useATSScore() {
  const dispatch = useDispatch();
  const { current, extractedKeywords } = useSelector(s => s.resume);

  useEffect(() => {
    if (!extractedKeywords.length) return;

    const normalize = str => str?.toLowerCase().trim() || '';

    const sections = {
      skills:    current.skills?.join(' ') || '',
      bullets:   current.experience?.flatMap(e => e.bullets || []).join(' ') || '',
      summary:   current.personal?.summary || '',
      education: current.education?.map(e => `${e.degree} ${e.field}`).join(' ') || '',
    };

    const weights = { skills: 3, bullets: 2, summary: 1, education: 0.5 };

    let totalScore = 0;
    const matched = [];

    extractedKeywords.forEach(kw => {
      const kwNorm = normalize(kw);
      let kwScore = 0;
      let kwMax = 0;

      Object.entries(sections).forEach(([section, text]) => {
        const w = weights[section];
        kwMax += w;
        if (normalize(text).includes(kwNorm)) kwScore += w;
      });

      if (kwScore > 0) {
        matched.push(kw);
        totalScore += kwScore / kwMax;
      }
    });

    const score = Math.round((totalScore / extractedKeywords.length) * 100);
    dispatch(setAtsScore({ score, matched }));
  }, [
    current.skills,
    current.experience,
    current.personal?.summary,
    current.education,
    extractedKeywords,
    dispatch,
  ]);
}