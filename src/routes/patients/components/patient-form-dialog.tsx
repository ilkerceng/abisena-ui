import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toInputDate } from '@/lib/date'
import {
  createPatientFormSchema,
  type PatientFormTranslate,
  type PatientFormValues,
} from '@/routes/patients/schemas/patient-schema'
import type { Patient } from '@/routes/patients/types/patient.types'
import {
  normalizeDepartment,
  normalizePriority,
  normalizeStatus,
  PATIENT_DEPARTMENTS,
  PATIENT_PRIORITIES,
  PATIENT_STATUSES,
} from '@/routes/patients/types/patient.types'

function patientToFormValues(patient: Patient): PatientFormValues {
  return {
    fullName: patient.fullName,
    birthDate: toInputDate(patient.birthDate),
    appointmentDate: toInputDate(patient.appointmentDate),
    department: normalizeDepartment(patient.department) ?? 'internal',
    status: normalizeStatus(patient.status),
    priority: normalizePriority(patient.priority),
    bloodType: patient.bloodType,
    score: patient.score,
    diagnosis_tr: patient.diagnosis_tr,
    diagnosis_en: patient.diagnosis_en,
    note_tr: patient.note_tr,
    note_en: patient.note_en,
    tags: patient.tags.join(', '),
    notes: patient.notes ?? '',
    isInsured: patient.isInsured,
    isFollowUp: patient.isFollowUp,
    isVaccinated: patient.isVaccinated,
  }
}

const defaultValues: PatientFormValues = {
  fullName: '',
  birthDate: '',
  appointmentDate: '',
  department: 'internal',
  status: 'waiting',
  priority: 'normal',
  bloodType: 'A+',
  score: 3,
  diagnosis_tr: '',
  diagnosis_en: '',
  note_tr: '',
  note_en: '',
  tags: '',
  notes: '',
  isInsured: true,
  isFollowUp: false,
  isVaccinated: true,
}

interface PatientFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode: 'create' | 'edit'
  patient?: Patient
  onSubmit: (values: PatientFormValues) => Promise<void>
  isSubmitting?: boolean
}

export function PatientFormDialog({
  open,
  onOpenChange,
  mode,
  patient,
  onSubmit,
  isSubmitting,
}: PatientFormDialogProps) {
  const { t, i18n } = useTranslation('patients')
  const { t: tc } = useTranslation('common')

  const patientFormSchema = useMemo(
    () => createPatientFormSchema(t as PatientFormTranslate),
    [t, i18n.language],
  )

  const form = useForm<PatientFormValues>({
    defaultValues,
    mode: 'onChange',
  })

  const applyZodErrors = useCallback(
    (values: PatientFormValues) => {
      const result = patientFormSchema.safeParse(values)
      form.clearErrors()

      if (result.success) {
        return result.data
      }

      for (const issue of result.error.issues) {
        const field = issue.path[0]
        if (typeof field === 'string') {
          form.setError(field as keyof PatientFormValues, {
            type: issue.code,
            message: issue.message,
          })
        }
      }

      return null
    },
    [form, patientFormSchema],
  )

  useEffect(() => {
    if (open) {
      form.reset(patient ? patientToFormValues(patient) : defaultValues)
      return
    }

    form.reset(defaultValues)
  }, [open, patient, form])

  const languageRef = useRef(i18n.language)

  useEffect(() => {
    if (languageRef.current === i18n.language) return
    languageRef.current = i18n.language

    if (!open || Object.keys(form.formState.errors).length === 0) return
    applyZodErrors(form.getValues())
  }, [i18n.language, open, applyZodErrors, form])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validated = applyZodErrors(form.getValues())
    if (!validated) return

    await onSubmit(validated)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {mode === 'create' ? t('newPatient') : t('editPatient')}
          </DialogTitle>
          <DialogDescription>{t('subtitle')}</DialogDescription>
        </DialogHeader>

        <form onSubmit={(event) => void handleSubmit(event)} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField label={t('form.fullName')} error={form.formState.errors.fullName?.message}>
              <Input {...form.register('fullName')} />
            </FormField>

            <FormField label={t('form.bloodType')} error={form.formState.errors.bloodType?.message}>
              <Input {...form.register('bloodType')} />
            </FormField>

            <FormField label={t('form.birthDate')} error={form.formState.errors.birthDate?.message}>
              <Input type="date" {...form.register('birthDate')} />
            </FormField>

            <FormField
              label={t('form.appointmentDate')}
              error={form.formState.errors.appointmentDate?.message}
            >
              <Input type="date" {...form.register('appointmentDate')} />
            </FormField>

            <EnumSelect
              label={t('form.department')}
              value={form.watch('department')}
              onChange={(value) =>
                form.setValue('department', value as PatientFormValues['department'])
              }
              options={PATIENT_DEPARTMENTS.map((d) => ({
                value: d,
                label: t(`department.${d}`),
              }))}
            />

            <EnumSelect
              label={t('form.status')}
              value={form.watch('status')}
              onChange={(value) =>
                form.setValue('status', value as PatientFormValues['status'])
              }
              options={PATIENT_STATUSES.map((s) => ({
                value: s,
                label: t(`status.${s}`),
              }))}
            />

            <EnumSelect
              label={t('form.priority')}
              value={form.watch('priority')}
              onChange={(value) =>
                form.setValue('priority', value as PatientFormValues['priority'])
              }
              options={PATIENT_PRIORITIES.map((p) => ({
                value: p,
                label: t(`priority.${p}`),
              }))}
            />

            <FormField label={t('form.score')} error={form.formState.errors.score?.message}>
              <Input
                type="number"
                min={1}
                max={5}
                {...form.register('score', { valueAsNumber: true })}
              />
            </FormField>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <FormField
              label={t('form.diagnosisTr')}
              error={form.formState.errors.diagnosis_tr?.message}
            >
              <Input {...form.register('diagnosis_tr')} />
            </FormField>

            <FormField
              label={t('form.diagnosisEn')}
              error={form.formState.errors.diagnosis_en?.message}
            >
              <Input {...form.register('diagnosis_en')} />
            </FormField>

            <FormField label={t('form.noteTr')} error={form.formState.errors.note_tr?.message}>
              <Input {...form.register('note_tr')} />
            </FormField>

            <FormField label={t('form.noteEn')} error={form.formState.errors.note_en?.message}>
              <Input {...form.register('note_en')} />
            </FormField>
          </div>

          <FormField label={t('form.tags')}>
            <Input {...form.register('tags')} placeholder="kalp, kronik" />
          </FormField>

          <FormField label={t('form.notes')}>
            <Input {...form.register('notes')} />
          </FormField>

          <div className="flex flex-wrap gap-6">
            <CheckboxField
              id="isInsured"
              label={t('form.isInsured')}
              checked={form.watch('isInsured')}
              onCheckedChange={(checked) => form.setValue('isInsured', checked === true)}
            />
            <CheckboxField
              id="isFollowUp"
              label={t('form.isFollowUp')}
              checked={form.watch('isFollowUp')}
              onCheckedChange={(checked) => form.setValue('isFollowUp', checked === true)}
            />
            <CheckboxField
              id="isVaccinated"
              label={t('form.isVaccinated')}
              checked={form.watch('isVaccinated')}
              onCheckedChange={(checked) => form.setValue('isVaccinated', checked === true)}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {tc('cancel')}
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {mode === 'create' ? tc('create') : tc('save')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

function FormField({
  label,
  error,
  children,
}: {
  label: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  )
}

function EnumSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function CheckboxField({
  id,
  label,
  checked,
  onCheckedChange,
}: {
  id: string
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id={id} checked={checked} onCheckedChange={onCheckedChange} />
      <Label htmlFor={id} className="font-normal">
        {label}
      </Label>
    </div>
  )
}
