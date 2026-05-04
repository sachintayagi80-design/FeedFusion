import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PreferencesState {
  categories: string[];
  darkMode: boolean;
}

const initialState: PreferencesState = {
  categories: ['technology', 'science'],
  darkMode: false,
};

const preferencesSlice = createSlice({
  name: 'preferences',
  initialState,
  reducers: {
    toggleCategory: (state, action: PayloadAction<string>) => {
      const index = state.categories.indexOf(action.payload);
      if (index > -1) {
        state.categories.splice(index, 1);
      } else {
        state.categories.push(action.payload);
      }
    },
    setDarkMode: (state, action: PayloadAction<boolean>) => {
      state.darkMode = action.payload;
    },
  },
});

export const { toggleCategory, setDarkMode } = preferencesSlice.actions;
export default preferencesSlice.reducer;