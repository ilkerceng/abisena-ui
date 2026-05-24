import type { Patient, PatientSortOption } from '@/routes/patients/types/patient.types'

function compareDates(a: string, b: string): number {
  return new Date(a).getTime() - new Date(b).getTime()
}

function compareStrings(a: string, b: string): number {
  return a.localeCompare(b, undefined, { sensitivity: 'base' })
}

export function sortPatients(
  patients: Patient[],
  sort: PatientSortOption = 'appointmentDate_desc',
): Patient[] {
  const sorted = [...patients]

  switch (sort) {
    case 'appointmentDate_asc':
      sorted.sort((a, b) => compareDates(a.appointmentDate, b.appointmentDate))
      break
    case 'appointmentDate_desc':
      sorted.sort((a, b) => compareDates(b.appointmentDate, a.appointmentDate))
      break
    case 'fullName_asc':
      sorted.sort((a, b) => compareStrings(a.fullName, b.fullName))
      break
    case 'fullName_desc':
      sorted.sort((a, b) => compareStrings(b.fullName, a.fullName))
      break
    case 'score_asc':
      sorted.sort((a, b) => a.score - b.score)
      break
    case 'score_desc':
      sorted.sort((a, b) => b.score - a.score)
      break
    case 'createdAt_desc':
      sorted.sort((a, b) => compareDates(b.createdAt, a.createdAt))
      break
    default:
      break
  }

  return sorted
}

export function getColumnSortDirection(
  currentSort: PatientSortOption | undefined,
  ascOption: PatientSortOption,
  descOption: PatientSortOption,
): 'asc' | 'desc' | null {
  if (currentSort === ascOption) return 'asc'
  if (currentSort === descOption) return 'desc'
  return null
}

export function toggleColumnSort(
  currentSort: PatientSortOption | undefined,
  ascOption: PatientSortOption,
  descOption: PatientSortOption,
): PatientSortOption | undefined {
  if (currentSort === ascOption) return descOption
  if (currentSort === descOption) return undefined
  return ascOption
}
