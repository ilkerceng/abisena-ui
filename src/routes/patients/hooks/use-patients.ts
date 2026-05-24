import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useCallback, useMemo, useState } from 'react'

import { fetchPatients, patientQueryKeys } from '@/api/patient-api'
import type { PatientFormValues } from '@/routes/patients/schemas/patient-schema'
import type { Patient } from '@/routes/patients/types/patient.types'
import {
  DEPARTMENT_TO_API,
  PRIORITY_TO_API,
  STATUS_TO_API,
} from '@/routes/patients/types/patient.types'

function formToPatient(values: PatientFormValues, id: string): Patient {
  const now = new Date().toISOString()
  const tags = values.tags
    .split(',')
    .map((tag) => tag.trim())
    .filter(Boolean)

  return {
    id,
    fullName: values.fullName,
    birthDate: values.birthDate,
    appointmentDate: `${values.appointmentDate}T00:00:00`,
    createdAt: now,
    department: DEPARTMENT_TO_API[values.department],
    status: STATUS_TO_API[values.status],
    priority: PRIORITY_TO_API[values.priority],
    bloodType: values.bloodType,
    score: values.score,
    note_tr: values.note_tr,
    note_en: values.note_en,
    diagnosis_tr: values.diagnosis_tr,
    diagnosis_en: values.diagnosis_en,
    isInsured: values.isInsured,
    isFollowUp: values.isFollowUp,
    isVaccinated: values.isVaccinated,
    tags,
    notes: values.notes?.trim() || null,
  }
}

function generatePatientId(): string {
  return `local-${crypto.randomUUID()}`
}

export function usePatients() {
  const queryClient = useQueryClient()
  const [createdPatients, setCreatedPatients] = useState<Patient[]>([])
  const [updatedById, setUpdatedById] = useState<Record<string, Patient>>({})
  const [deletedIds, setDeletedIds] = useState<Set<string>>(() => new Set())

  const patientsQuery = useQuery({
    queryKey: patientQueryKeys.all,
    queryFn: fetchPatients,
    staleTime: 60_000,
  })

  const patients = useMemo(() => {
    const apiPatients = patientsQuery.data ?? []
    const mergedApi = apiPatients
      .filter((patient) => !deletedIds.has(patient.id))
      .map((patient) => updatedById[patient.id] ?? patient)

    const localPatients = createdPatients.filter(
      (patient) => !deletedIds.has(patient.id),
    )

    return [...mergedApi, ...localPatients]
  }, [patientsQuery.data, createdPatients, updatedById, deletedIds])

  const createMutation = useMutation({
    mutationFn: async (values: PatientFormValues) => {
      const patient = formToPatient(values, generatePatientId())
      setCreatedPatients((prev) => [...prev, patient])
      return patient
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: patientQueryKeys.all })
    },
  })

  const updateMutation = useMutation({
    mutationFn: async ({
      id,
      values,
      existing,
    }: {
      id: string
      values: PatientFormValues
      existing: Patient
    }) => {
      const patient: Patient = {
        ...formToPatient(values, id),
        createdAt: existing.createdAt,
      }

      if (id.startsWith('local-')) {
        setCreatedPatients((prev) =>
          prev.map((item) => (item.id === id ? patient : item)),
        )
      } else {
        setUpdatedById((prev) => ({ ...prev, [id]: patient }))
      }

      return patient
    },
  })

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      setDeletedIds((prev) => new Set(prev).add(id))
      if (id.startsWith('local-')) {
        setCreatedPatients((prev) => prev.filter((patient) => patient.id !== id))
      }
    },
  })

  const getPatientById = useCallback(
    (id: string) => patients.find((patient) => patient.id === id),
    [patients],
  )

  const updatePatientById = useCallback(
    async (id: string, values: PatientFormValues, existing: Patient) =>
      updateMutation.mutateAsync({ id, values, existing }),
    [updateMutation],
  )

  const deletePatientById = useCallback(
    async (id: string) => deleteMutation.mutateAsync(id),
    [deleteMutation],
  )

  return {
    patients,
    isLoading: patientsQuery.isLoading,
    isFetching: patientsQuery.isFetching,
    isError: patientsQuery.isError,
    error: patientsQuery.error,
    refetch: patientsQuery.refetch,
    createPatient: createMutation.mutateAsync,
    updatePatient: updatePatientById,
    deletePatient: deletePatientById,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
    getPatientById,
  }
}
