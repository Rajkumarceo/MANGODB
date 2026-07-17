import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Request interceptor to attach JWT token
axios.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const fetchContent = async () => {
  try {
    const res = await axios.get(`${API_URL}/content`);
    return res.data;
  } catch (error) {
    console.error("Error fetching CMS content:", error);
    return {
      hero_title: 'Titanobova Private Limited',
      hero_subtitle: 'The Digital Headquarters of Rajkumar',
      founder_role: 'AI Engineer | UI/UX Designer | Full-Stack Developer'
    };
  }
};

export const loginUser = async (email, password) => {
  const res = await axios.post(`${API_URL}/auth/login`, { email, password });
  return res.data;
};

export const registerUser = async (username, email, password) => {
  const res = await axios.post(`${API_URL}/auth/register`, { username, email, password });
  return res.data;
};

export const getMe = async () => {
  const res = await axios.get(`${API_URL}/auth/me`);
  return res.data;
};
