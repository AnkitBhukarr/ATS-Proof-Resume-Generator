import { createSlice } from '@reduxjs/toolkit';

const defaultResume = {
  personal: {
    name: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    summary: '',
  },
  education: [],
  experience: [],
  skills: [],
  atsScore: 0,
  matchedKeywords: [],
};

const resumeSlice = createSlice({
  name: 'resume',
  initialState: {
    current: defaultResume,
    saved: [],
    jdText: '',
    extractedKeywords: [],
    isRewriting: false,
  },
  reducers: {
    updatePersonal(state, { payload }) {
      state.current.personal = { ...state.current.personal, ...payload };
    },

    addEducation(state, { payload }) {
      state.current.education.push({ id: Date.now(), ...payload });
    },
    updateEducation(state, { payload }) {
      const idx = state.current.education.findIndex(e => e.id === payload.id);
      if (idx !== -1) state.current.education[idx] = payload;
    },
    removeEducation(state, { payload }) {
      state.current.education = state.current.education.filter(e => e.id !== payload);
    },

    addExperience(state, { payload }) {
      state.current.experience.push({ id: Date.now(), bullets: [''], ...payload });
    },
    updateExperience(state, { payload }) {
      const idx = state.current.experience.findIndex(e => e.id === payload.id);
      if (idx !== -1) state.current.experience[idx] = payload;
    },
    removeExperience(state, { payload }) {
      state.current.experience = state.current.experience.filter(e => e.id !== payload);
    },
    addBullet(state, { payload: expId }) {
      const exp = state.current.experience.find(e => e.id === expId);
      if (exp) exp.bullets.push('');
    },
    updateBullet(state, { payload: { expId, bulletIdx, text } }) {
      const exp = state.current.experience.find(e => e.id === expId);
      if (exp) exp.bullets[bulletIdx] = text;
    },
    removeBullet(state, { payload: { expId, bulletIdx } }) {
      const exp = state.current.experience.find(e => e.id === expId);
      if (exp) exp.bullets.splice(bulletIdx, 1);
    },

    setSkills(state, { payload }) {
      state.current.skills = payload;
    },

    setJdText(state, { payload }) {
      state.jdText = payload;
    },
    setExtractedKeywords(state, { payload }) {
      state.extractedKeywords = payload;
    },
    setAtsScore(state, { payload }) {
      state.current.atsScore = payload.score;
      state.current.matchedKeywords = payload.matched;
    },
    setIsRewriting(state, { payload }) {
      state.isRewriting = payload;
    },

    saveResume(state) {
      state.saved.push({ ...state.current, savedAt: new Date().toISOString() });
    },
    loadResume(state, { payload }) {
      state.current = payload;
    },
    resetResume(state) {
      state.current = defaultResume;
    },
  },
});

export const {
  updatePersonal,
  addEducation, updateEducation, removeEducation,
  addExperience, updateExperience, removeExperience,
  addBullet, updateBullet, removeBullet,
  setSkills,
  setJdText, setExtractedKeywords, setAtsScore, setIsRewriting,
  saveResume, loadResume, resetResume,
} = resumeSlice.actions;

export default resumeSlice.reducer;