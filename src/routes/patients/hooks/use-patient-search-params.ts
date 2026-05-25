import { useNavigate } from '@tanstack/react-router'
import { useCallback, useMemo } from 'react'

import { Route } from '@/routes/_app/patients/index'
import type {
  PatientDepartment,
  PatientPriority,
  PatientSearchParams,
  PatientSortOption,
  PatientStatus,
} from '@/routes/patients/types/patient.types'
import type { PatientSearchParamsInput } from '@/routes/patients/schemas/patient-schema'

export function usePatientSearchParams() {
  const search = Route.useSearch()
  const navigate = useNavigate({ from: '/patients/' })

  const params: PatientSearchParams = useMemo(
    () => ({
      search: search.search,
      status: search.status,
      department: search.department,
      priority: search.priority,
      sort: search.sort,
    }),
    [search],
  )

  const setParams = useCallback(
    (updates: Partial<PatientSearchParams>) => {
      void navigate({
        search: (prev) => {
          const next = { ...prev, ...updates } as PatientSearchParamsInput
          for (const key of Object.keys(updates) as (keyof PatientSearchParams)[]) {
            if (updates[key] === undefined || updates[key] === '') {
              delete next[key]
            }
          }
          return next
        },
      })
    },
    [navigate],
  )

  const setSearch = useCallback(
    (value: string) => setParams({ search: value || undefined }),
    [setParams],
  )

  const setStatus = useCallback(
    (status: PatientStatus | undefined) => setParams({ status }),
    [setParams],
  )

  const setDepartment = useCallback(
    (department: PatientDepartment | undefined) =>
      setParams({ department }),
    [setParams],
  )

  const setPriority = useCallback(
    (priority: PatientPriority | undefined) => setParams({ priority }),
    [setParams],
  )

  const setSort = useCallback(
    (sort: PatientSortOption | undefined) => setParams({ sort }),
    [setParams],
  )

  const clearFilters = useCallback(() => {
    void navigate({
      search: {
        sort: params.sort ?? 'appointmentDate_desc',
      },
    })
  }, [navigate, params.sort])

  const hasActiveFilters = Boolean(
    params.search || params.status || params.department || params.priority,
  )

  return {
    params,
    setParams,
    setSearch,
    setStatus,
    setDepartment,
    setPriority,
    setSort,
    clearFilters,
    hasActiveFilters,
  }
}
