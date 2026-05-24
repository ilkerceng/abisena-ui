import { z } from 'zod'

import {
  PATIENT_DEPARTMENTS,
  PATIENT_PRIORITIES,
  PATIENT_SORT_OPTIONS,
  PATIENT_STATUSES,
} from '@/routes/patients/types/patient.types'

export const patientSearchParamsSchema = z.object({
  search: z.string().optional(),
  status: z.enum(PATIENT_STATUSES).optional(),
  department: z.enum(PATIENT_DEPARTMENTS).optional(),
  priority: z.enum(PATIENT_PRIORITIES).optional(),
  sort: z.enum(PATIENT_SORT_OPTIONS).optional(),
})

export type PatientFormTranslate = (
  key:
    | 'validation.fullNameMin'
    | 'validation.birthDateRequired'
    | 'validation.appointmentDateRequired'
    | 'validation.bloodTypeRequired'
    | 'validation.scoreInvalid'
    | 'validation.scoreMin'
    | 'validation.scoreMax'
    | 'validation.diagnosisTrRequired'
    | 'validation.diagnosisEnRequired'
    | 'validation.noteTrRequired'
    | 'validation.noteEnRequired',
) => string

export function createPatientFormSchema(t: PatientFormTranslate) {
  return z.object({
    fullName: z.string().min(2, t('validation.fullNameMin')),
    birthDate: z.string().min(1, t('validation.birthDateRequired')),
    appointmentDate: z.string().min(1, t('validation.appointmentDateRequired')),
    department: z.enum(PATIENT_DEPARTMENTS),
    status: z.enum(PATIENT_STATUSES),
    priority: z.enum(PATIENT_PRIORITIES),
    bloodType: z.string().min(1, t('validation.bloodTypeRequired')),
    score: z
      .number({
        invalid_type_error: t('validation.scoreInvalid'),
      })
      .int()
      .min(1, t('validation.scoreMin'))
      .max(5, t('validation.scoreMax')),
    diagnosis_tr: z.string().min(1, t('validation.diagnosisTrRequired')),
    diagnosis_en: z.string().min(1, t('validation.diagnosisEnRequired')),
    note_tr: z.string().min(1, t('validation.noteTrRequired')),
    note_en: z.string().min(1, t('validation.noteEnRequired')),
    tags: z.string(),
    notes: z.string().optional(),
    isInsured: z.boolean(),
    isFollowUp: z.boolean(),
    isVaccinated: z.boolean(),
  })
}

export type PatientFormValues = z.infer<ReturnType<typeof createPatientFormSchema>>
export type PatientSearchParamsInput = z.infer<typeof patientSearchParamsSchema>
