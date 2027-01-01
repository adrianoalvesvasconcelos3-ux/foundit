import axios from 'axios';

// O endereço vem do .env, para não ficar escrito no código
export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 5000,
});