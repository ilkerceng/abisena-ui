import type { Patient, PatientSearchParams } from '@/routes/patients/types/patient.types'
import {
  DEPARTMENT_TO_API,
  PRIORITY_TO_API,
  STATUS_TO_API,
} from '@/routes/patients/types/patient.types'

function matchesSearch(patient: Patient, search: string): boolean {
  const query = search.trim().toLowerCase()
  if (!query) return true

  return patient.fullName.toLowerCase().includes(query)
}

export function filterPatients(
  patients: Patient[],
  params: PatientSearchParams,
): Patient[] {
  return patients.filter((patient) => {
    if (params.search && !matchesSearch(patient, params.search)) {
      return false
    }

    if (params.status && patient.status !== STATUS_TO_API[params.status]) {
      return false
    }

    if (
      params.department &&
      patient.department !== DEPARTMENT_TO_API[params.department]
    ) {
      return false
    }

    if (params.priority && patient.priority !== PRIORITY_TO_API[params.priority]) {
      return false
    }

    return true
  })
}
