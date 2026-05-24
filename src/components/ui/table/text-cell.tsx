interface TextCellProps {
  value: string | null | undefined
  className?: string
}

export function TextCell({ value, className }: TextCellProps) {
  if (!value?.trim()) {
    return <span className="text-muted-foreground">—</span>
  }

  return (
    <span className={className} title={value}>
      {value}
    </span>
  )
}
