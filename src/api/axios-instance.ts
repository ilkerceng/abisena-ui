import axios from 'axios'

import { setupAxiosInterceptors } from '@/api/axios-interceptors'

export const PATIENTS_API_URL = import.meta.env.VITE_PATIENTS_API_URL

export const axiosInstance = axios.create({
  baseURL: PATIENTS_API_URL,
  timeout: 30_000,
  headers: {
    'Content-Type': 'application/json',
  },
})

setupAxiosInterceptors(axiosInstance)
