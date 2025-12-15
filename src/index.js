import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import App from "./components/App";
import "./styles/App.css";

/* ---------------- REDUX SLICE ---------------- */
const resumeSlice = createSlice({
  name: "resume",
  initialState: {
    step: 1,
    profile: {},
    education: [],
    skills: [],
    projects: [],
    social: []
  },
  reducers: {
    next: s => { if (s.step < 6) s.step++; },
    back: s => { if (s.step > 1) s.step--; },
    setProfile: (s, a) => { s.profile = a.payload; },
    addEducation: (s, a) => s.education.push(a.payload),
    addSkill: (s, a) => s.skills.push(a.payload),
    addProject: (s, a) => s.projects.push(a.payload),
    addSocial: (s, a) => s.social.push(a.payload),
    reset: () => resumeSlice.getInitialState()
  }
});

export const actions = resumeSlice.actions;

const store = configureStore({
  reducer: resumeSlice.reducer
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
