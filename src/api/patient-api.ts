import { axiosInstance } from '@/api/axios-instance'
import type { Patient } from '@/routes/patients/types/patient.types'

const PATIENTS_API_URL = 'https://v0-json-api-three.vercel.app/api/data'

export async function fetchPatients(): Promise<Patient[]> {
  const { data } = await axiosInstance.get<Patient[]>(PATIENTS_API_URL)

  if (!Array.isArray(data)) {
    throw new Error('Invalid patients response')
  }

  return data
}

export const patientQueryKeys = {
  all: ['patients'] as const,
}
