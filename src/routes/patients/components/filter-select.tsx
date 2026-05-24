import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface FilterSelectProps<T extends string | number> {
  label: string
  value: T
  onValueChange: (value: T) => void
  options: { value: T; label: string }[]
}

export function FilterSelect<T extends string | number>({
  label,
  value,
  onValueChange,
  options,
}: FilterSelectProps<T>) {
  const usesNumericValues = options.some((option) => typeof option.value === 'number')

  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-muted-foreground">{label}</Label>
      <Select
        value={String(value)}
        onValueChange={(nextValue) => {
          if (usesNumericValues && nextValue !== 'all') {
            onValueChange(Number(nextValue) as T)
            return
          }
          onValueChange(nextValue as T)
        }}
      >
        <SelectTrigger aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={String(option.value)} value={String(option.value)}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
