// api/index.js — Centralized Axios API client

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token to every request automatically
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const signup = (data) => API.post("/auth/signup", data);
export const login  = (data) => API.post("/auth/login", data);
export const getMe  = () => API.get("/user/me");

// Student profile
export const saveProfile = (data) => API.post("/student/profile", data);
export const getProfile  = () => API.get("/student/profile");

// Test
export const getQuestions  = () => API.get("/questions");
export const submitTest    = (answers) => API.post("/test/submit", { answers });

// Results
export const getResults = () => API.get("/results");

// AI Assistant
export const askAI = (question) => API.post("/ai/ask", { question });

// PDF Download
export const downloadResultsPDF = () => API.get("/results/download-pdf", { responseType: 'blob' });

