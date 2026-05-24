import { useVirtualizer } from '@tanstack/react-virtual'
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react'
import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  BooleanCell,
  SortableTableHead,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TextCell,
} from '@/components/ui/table'
import { formatDate, type AppLocale } from '@/lib/date'
import { cn } from '@/lib/utils'
import { usePatientSearchParams } from '@/routes/patients/hooks/use-patient-search-params'
import { PatientFormDialog } from '@/routes/patients/components/patient-form-dialog'
import { PatientPriorityBadge } from '@/routes/patients/components/patient-priority-badge'
import { PatientStatusBadge } from '@/routes/patients/components/patient-status-badge'
import { PatientTagsCell } from '@/routes/patients/components/patient-tags-cell'
import type { PatientFormValues } from '@/routes/patients/schemas/patient-schema'
import type { Patient } from '@/routes/patients/types/patient.types'
import { normalizeDepartment } from '@/routes/patients/types/patient.types'
import {
  getColumnSortDirection,
  toggleColumnSort,
} from '@/routes/patients/utils/patient-sorting'

const ROW_HEIGHT = 49
const COLUMN_COUNT = 19

const tableHeaderClass =
  'sticky top-0 z-20 bg-muted shadow-[0_1px_0_0_hsl(var(--border))] [&_th]:bg-muted'
const stickyLeftHeadClass = 'sticky left-0 z-40 min-w-[140px] bg-muted'
const stickyRightHeadClass = 'sticky right-0 z-40 w-[70px] bg-muted'
const stickyLeftCellClass = 'sticky left-0 z-10 bg-card font-medium'
const stickyRightCellClass = 'sticky right-0 z-10 bg-card'

interface PatientTableProps {
  patients: Patient[]
  onUpdate: (
    id: string,
    values: PatientFormValues,
    existing: Patient,
  ) => Promise<unknown>
  onDelete: (id: string) => Promise<unknown>
  isUpdating?: boolean
  isDeleting?: boolean
}

export function PatientTable({
  patients,
  onUpdate,
  onDelete,
  isUpdating,
  isDeleting,
}: PatientTableProps) {
  const { t, i18n } = useTranslation('patients')
  const { t: tc } = useTranslation('common')
  const { params, setSort } = usePatientSearchParams()
  const currentSort = params.sort
  const locale = (i18n.language.startsWith('tr') ? 'tr' : 'en') as AppLocale

  const scrollRef = useRef<HTMLDivElement>(null)
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null)
  const [deletingPatient, setDeletingPatient] = useState<Patient | null>(null)

  const rowVirtualizer = useVirtualizer({
    count: patients.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 10,
  })

  const virtualRows = rowVirtualizer.getVirtualItems()
  const paddingTop = virtualRows.length > 0 ? virtualRows[0].start : 0
  const paddingBottom =
    virtualRows.length > 0
      ? rowVirtualizer.getTotalSize() - virtualRows[virtualRows.length - 1].end
      : 0

  const getDepartmentLabel = (department: string) => {
    const key = normalizeDepartment(department)
    return key ? t(`department.${key}`) : department
  }

  const formatPatientDate = (value: string) =>
    formatDate(value, 'dd MMM yyyy', locale)

  return (
    <>
      <div
        ref={scrollRef}
        className={cn(
          'relative max-h-[min(70vh,720px)] overflow-auto',
          'rounded-xl border bg-card shadow-sm',
        )}
      >
          <table className={cn('min-w-[2200px] w-full caption-bottom text-sm')}>
            <TableHeader className={tableHeaderClass}>
              <TableRow>
                <SortableTableHead
                  className={stickyLeftHeadClass}
                  label={t('columns.fullName')}
                  sortDirection={getColumnSortDirection(
                    currentSort,
                    'fullName_asc',
                    'fullName_desc',
                  )}
                  onSort={() =>
                    setSort(
                      toggleColumnSort(currentSort, 'fullName_asc', 'fullName_desc'),
                    )
                  }
                />
                <TableHead>{t('columns.birthDate')}</TableHead>
                <SortableTableHead
                  label={t('columns.appointmentDate')}
                  sortDirection={getColumnSortDirection(
                    currentSort,
                    'appointmentDate_asc',
                    'appointmentDate_desc',
                  )}
                  onSort={() =>
                    setSort(
                      toggleColumnSort(
                        currentSort,
                        'appointmentDate_asc',
                        'appointmentDate_desc',
                      ),
                    )
                  }
                />
                <TableHead>{t('columns.createdAt')}</TableHead>
                <TableHead>{t('columns.department')}</TableHead>
                <TableHead>{t('columns.status')}</TableHead>
                <TableHead>{t('columns.priority')}</TableHead>
                <TableHead className="min-w-[120px]">{t('columns.bloodType')}</TableHead>
                <TableHead className="text-right">{t('columns.score')}</TableHead>
                <TableHead className="min-w-[140px]">{t('columns.diagnosisTr')}</TableHead>
                <TableHead className="min-w-[140px]">{t('columns.diagnosisEn')}</TableHead>
                <TableHead className="min-w-[160px]">{t('columns.noteTr')}</TableHead>
                <TableHead className="min-w-[160px]">{t('columns.noteEn')}</TableHead>
                <TableHead>{t('columns.isInsured')}</TableHead>
                <TableHead className="min-w-[120px]">{t('columns.isFollowUp')}</TableHead>
                <TableHead>{t('columns.isVaccinated')}</TableHead>
                <TableHead className="min-w-[120px]">{t('columns.tags')}</TableHead>
                <TableHead className="min-w-[140px]">{t('columns.notes')}</TableHead>
                <TableHead className={stickyRightHeadClass}>
                  <span className="sr-only">{tc('actions')}</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paddingTop > 0 ? (
                <tr aria-hidden="true">
                  <td
                    colSpan={COLUMN_COUNT}
                    className="border-0 p-0"
                    style={{ height: paddingTop }}
                  />
                </tr>
              ) : null}
              {virtualRows.map((virtualRow) => {
                const patient = patients[virtualRow.index]
                return (
                  <PatientTableRow
                    key={patient.id}
                    patient={patient}
                    formatPatientDate={formatPatientDate}
                    getDepartmentLabel={getDepartmentLabel}
                    onEdit={setEditingPatient}
                    onDelete={setDeletingPatient}
                    tc={tc}
                  />
                )
              })}
              {paddingBottom > 0 ? (
                <tr aria-hidden="true">
                  <td
                    colSpan={COLUMN_COUNT}
                    className="border-0 p-0"
                    style={{ height: paddingBottom }}
                  />
                </tr>
              ) : null}
            </TableBody>
          </table>
      </div>

      <PatientFormDialog
        open={Boolean(editingPatient)}
        onOpenChange={(open) => !open && setEditingPatient(null)}
        mode="edit"
        patient={editingPatient ?? undefined}
        isSubmitting={isUpdating}
        onSubmit={async (values) => {
          if (!editingPatient) return
          await onUpdate(editingPatient.id, values, editingPatient)
          toast.success(t('toast.updated'))
          setEditingPatient(null)
        }}
      />

      <Dialog
        open={Boolean(deletingPatient)}
        onOpenChange={(open) => !open && setDeletingPatient(null)}
      >
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{tc('confirmDelete')}</DialogTitle>
            <DialogDescription>{tc('confirmDeleteDescription')}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeletingPatient(null)}>
              {tc('cancel')}
            </Button>
            <Button
              variant="destructive"
              disabled={isDeleting}
              onClick={async () => {
                if (!deletingPatient) return
                await onDelete(deletingPatient.id)
                toast.success(t('toast.deleted'))
                setDeletingPatient(null)
              }}
            >
              {tc('delete')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}

interface PatientTableRowProps {
  patient: Patient
  formatPatientDate: (value: string) => string
  getDepartmentLabel: (department: string) => string
  onEdit: (patient: Patient) => void
  onDelete: (patient: Patient) => void
  tc: ReturnType<typeof useTranslation<'common'>>['t']
}

function PatientTableRow({
  patient,
  formatPatientDate,
  getDepartmentLabel,
  onEdit,
  onDelete,
  tc,
}: PatientTableRowProps) {
  return (
    <TableRow style={{ height: ROW_HEIGHT }}>
      <TableCell className={stickyLeftCellClass}>
        {patient.fullName}
      </TableCell>
      <TableCell className="min-w-[120px]">{formatPatientDate(patient.birthDate)}</TableCell>
      <TableCell className="min-w-[140px]">
        {formatPatientDate(patient.appointmentDate)}
      </TableCell>
      <TableCell className="min-w-[160px]">{formatPatientDate(patient.createdAt)}</TableCell>
      <TableCell>{getDepartmentLabel(patient.department)}</TableCell>
      <TableCell>
        <PatientStatusBadge status={patient.status} />
      </TableCell>
      <TableCell>
        <PatientPriorityBadge priority={patient.priority} />
      </TableCell>
      <TableCell>{patient.bloodType}</TableCell>
      <TableCell className="text-right">{patient.score}</TableCell>
      <TableCell className="max-w-[180px]">
        <TextCell value={patient.diagnosis_tr} className="block truncate" />
      </TableCell>
      <TableCell className="max-w-[180px]">
        <TextCell value={patient.diagnosis_en} className="block truncate" />
      </TableCell>
      <TableCell className="max-w-[200px]">
        <TextCell value={patient.note_tr} className="block truncate" />
      </TableCell>
      <TableCell className="max-w-[200px]">
        <TextCell value={patient.note_en} className="block truncate" />
      </TableCell>
      <TableCell>
        <BooleanCell value={patient.isInsured} />
      </TableCell>
      <TableCell>
        <BooleanCell value={patient.isFollowUp} />
      </TableCell>
      <TableCell>
        <BooleanCell value={patient.isVaccinated} />
      </TableCell>
      <TableCell>
        <PatientTagsCell tags={patient.tags} />
      </TableCell>
      <TableCell className="max-w-[200px]">
        <TextCell value={patient.notes} className="block truncate" />
      </TableCell>
      <TableCell className={stickyRightCellClass}>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={tc('actions')}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onEdit(patient)}>
              <Pencil className="h-4 w-4" />
              {tc('edit')}
            </DropdownMenuItem>
            <DropdownMenuItem
              className="text-destructive focus:text-destructive"
              onClick={() => onDelete(patient)}
            >
              <Trash2 className="h-4 w-4" />
              {tc('delete')}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}
