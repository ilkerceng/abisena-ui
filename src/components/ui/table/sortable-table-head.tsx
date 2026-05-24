import { ArrowDown, ArrowUp, ArrowUpDown } from 'lucide-react'

import { cn } from '@/lib/utils'

import { TableHead } from './table'

export type SortDirection = 'asc' | 'desc' | null

interface SortableTableHeadProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  label: string
  sortDirection: SortDirection
  onSort: () => void
}

export function SortableTableHead({
  label,
  sortDirection,
  onSort,
  className,
  ...props
}: SortableTableHeadProps) {
  const SortIcon =
    sortDirection === 'asc'
      ? ArrowUp
      : sortDirection === 'desc'
        ? ArrowDown
        : ArrowUpDown

  return (
    <TableHead className={className} {...props}>
      <button
        type="button"
        onClick={onSort}
        className={cn(
          'inline-flex cursor-pointer items-center gap-1 rounded-sm transition-colors',
          'hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring',
          sortDirection && 'text-foreground',
        )}
        aria-label={label}
        aria-sort={
          sortDirection === 'asc'
            ? 'ascending'
            : sortDirection === 'desc'
              ? 'descending'
              : 'none'
        }
      >
        <span>{label}</span>
        <SortIcon
          className={cn('h-3.5 w-3.5 shrink-0', !sortDirection && 'opacity-40')}
          aria-hidden
        />
      </button>
    </TableHead>
  )
}
