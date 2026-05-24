export const PATIENT_STATUSES = [
  'waiting',
  'in_examination',
  'completed',
  'cancelled',
] as const

export const PATIENT_PRIORITIES = ['urgent', 'normal'] as const

export const PATIENT_DEPARTMENTS = [
  'neurology',
  'internal',
  'pediatrics',
  'cardiology',
  'orthopedics',
] as const

export const PATIENT_SORT_OPTIONS = [
  'appointmentDate_desc',
  'appointmentDate_asc',
  'fullName_asc',
  'fullName_desc',
  'score_desc',
  'score_asc',
  'createdAt_desc',
] as const

export type PatientStatus = (typeof PATIENT_STATUSES)[number]
export type PatientPriority = (typeof PATIENT_PRIORITIES)[number]
export type PatientDepartment = (typeof PATIENT_DEPARTMENTS)[number]
export type PatientSortOption = (typeof PATIENT_SORT_OPTIONS)[number]

export interface Patient {
  id: string
  fullName: string
  birthDate: string
  appointmentDate: string
  createdAt: string
  department: string
  status: string
  priority: string
  bloodType: string
  score: number
  note_tr: string
  note_en: string
  diagnosis_tr: string
  diagnosis_en: string
  isInsured: boolean
  isFollowUp: boolean
  isVaccinated: boolean
  tags: string[]
  notes: string | null
}

export interface PatientSearchParams {
  search?: string
  status?: PatientStatus
  department?: PatientDepartment
  priority?: PatientPriority
  sort?: PatientSortOption
}

/** Maps API Turkish values to URL slug keys */
export const STATUS_FROM_API: Record<string, PatientStatus> = {
  Bekliyor: 'waiting',
  Muayenede: 'in_examination',
  Tamamlandı: 'completed',
  İptal: 'cancelled',
}

export const STATUS_TO_API: Record<PatientStatus, string> = {
  waiting: 'Bekliyor',
  in_examination: 'Muayenede',
  completed: 'Tamamlandı',
  cancelled: 'İptal',
}

export const PRIORITY_FROM_API: Record<string, PatientPriority> = {
  acil: 'urgent',
  normal: 'normal',
}

export const PRIORITY_TO_API: Record<PatientPriority, string> = {
  urgent: 'acil',
  normal: 'normal',
}

export const DEPARTMENT_FROM_API: Record<string, PatientDepartment> = {
  Nöroloji: 'neurology',
  Dahiliye: 'internal',
  Pediatri: 'pediatrics',
  Kardiyoloji: 'cardiology',
  Ortopedi: 'orthopedics',
}

export const DEPARTMENT_TO_API: Record<PatientDepartment, string> = {
  neurology: 'Nöroloji',
  internal: 'Dahiliye',
  pediatrics: 'Pediatri',
  cardiology: 'Kardiyoloji',
  orthopedics: 'Ortopedi',
}

export function normalizeStatus(status: string): PatientStatus {
  return STATUS_FROM_API[status] ?? 'waiting'
}

export function normalizePriority(priority: string): PatientPriority {
  return PRIORITY_FROM_API[priority] ?? 'normal'
}

export function normalizeDepartment(department: string): PatientDepartment | null {
  return DEPARTMENT_FROM_API[department] ?? null
}
