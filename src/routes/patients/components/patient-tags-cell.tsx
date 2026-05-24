import { useTranslation } from 'react-i18next'

import { Badge } from '@/components/ui/badge'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const VISIBLE_TAG_COUNT = 1

interface PatientTagsCellProps {
  tags: string[]
}

export function PatientTagsCell({ tags }: PatientTagsCellProps) {
  const { t } = useTranslation('patients')
  const visible = tags.slice(0, VISIBLE_TAG_COUNT)
  const hiddenCount = tags.length - VISIBLE_TAG_COUNT

  if (tags.length === 0) {
    return <span className="text-muted-foreground">—</span>
  }

  return (
    <div className="flex max-w-[200px] items-center gap-1 whitespace-nowrap">
      {visible.map((tag) => (
        <Badge key={tag} variant="secondary" className="max-w-[100px] shrink-0 truncate text-xs">
          {tag}
        </Badge>
      ))}

      {hiddenCount > 0 && (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              className="inline-flex shrink-0 cursor-pointer items-center rounded-md border border-transparent bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring data-[state=open]:bg-secondary/80"
              aria-label={t('tagsOverflow.showAll', { count: tags.length })}
            >
              +{hiddenCount}
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="max-w-xs">
            <div className="flex flex-wrap gap-1 p-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      )}
    </div>
  )
}
