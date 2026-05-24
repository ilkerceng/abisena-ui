import type { Patient, PatientSearchParams } from '@/routes/patients/types/patient.types'
import {
  DEPARTMENT_TO_API,
  PRIORITY_TO_API,
  STATUS_TO_API,
} from '@/routes/patients/types/patient.types'

function matchesSearch(patient: Patient, search: string, locale: 'en' | 'tr'): boolean {
  const query = search.trim().toLowerCase()
  if (!query) return true

  const diagnosis =
    locale === 'tr' ? patient.diagnosis_tr : patient.diagnosis_en

  const haystack = [
    patient.fullName,
    patient.department,
    patient.status,
    patient.priority,
    diagnosis,
    patient.note_tr,
    patient.note_en,
    patient.bloodType,
    patient.notes ?? '',
    ...patient.tags,
  ]
    .join(' ')
    .toLowerCase()

  return haystack.includes(query)
}

export function filterPatients(
  patients: Patient[],
  params: PatientSearchParams,
  locale: 'en' | 'tr' = 'en',
): Patient[] {
  return patients.filter((patient) => {
    if (params.search && !matchesSearch(patient, params.search, locale)) {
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
