import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://workintech-fe-ecommerce.onrender.com',
  timeout: 20000,
});

// Authentication will be implemented in T10/T11. The assignment requires the raw token.
export function setAuthorization(token) {
  if (token) api.defaults.headers.common.Authorization = token;
  else delete api.defaults.headers.common.Authorization;
}
