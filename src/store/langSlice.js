import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  langue: 'fr', // 'fr' ou 'en'
};

const sliceLangue = createSlice({
  name: 'langue',
  initialState,
  reducers: {
    definirLangue: (state, action) => {
      state.langue = action.payload;
    },
    basculerLangue: (state) => {
      state.langue = state.langue === 'fr' ? 'en' : 'fr';
    },
  },
});

export const { definirLangue, basculerLangue } = sliceLangue.actions;
export default sliceLangue.reducer;
