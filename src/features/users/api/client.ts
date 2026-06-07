import { create } from 'axios';

export const apiClient = create({
  baseURL: 'https://dummyjson.com',
  timeout: 10_000,
});
