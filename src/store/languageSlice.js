import { createSlice } from "@reduxjs/toolkit";

const loadLanguage = () => {
  try {
    const stored = localStorage.getItem("preferredLanguage");
    return stored || "en";
  } catch {
    return "en";
  }
};

const initialState = {
  current: loadLanguage(),
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage(state, action) {
      state.current = action.payload;
      try {
        localStorage.setItem("preferredLanguage", action.payload);
      } catch {
        // ignore storage errors
      }
    },
  },
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
