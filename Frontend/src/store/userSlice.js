import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    plan: 'free', // 'free' | 'pro'
    token: null,
  },
  reducers: {
    setUser(state, { payload }) {
      state.profile = payload.profile;
      state.plan = payload.plan;
      state.token = payload.token;
    },
    upgradePlan(state) {
      state.plan = 'pro';
    },
    logout(state) {
      state.profile = null;
      state.plan = 'free';
      state.token = null;
    },
  },
});

export const { setUser, upgradePlan, logout } = userSlice.actions;
export default userSlice.reducer;