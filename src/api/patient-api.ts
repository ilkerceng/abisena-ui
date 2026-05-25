import { axiosInstance } from '@/api/axios-instance'
import type { Patient } from '@/routes/patients/types/patient.types'

export async function fetchPatients(): Promise<Patient[]> {
  const { data } = await axiosInstance.get<Patient[]>('')

  if (!Array.isArray(data)) {
    throw new Error('Invalid patients response')
  }

  return data
}

export const patientQueryKeys = {
  all: ['patients'] as const,
}
