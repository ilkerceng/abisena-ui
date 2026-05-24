import { RefreshCw } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { Button, type ButtonProps } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface RefetchButtonProps extends Omit<ButtonProps, 'onClick' | 'children'> {
  isFetching?: boolean
  onRefetch: () => void | Promise<unknown>
  label?: string
}

export function RefetchButton({
  isFetching = false,
  onRefetch,
  label,
  variant = 'outline',
  size = 'default',
  className,
  disabled,
  ...props
}: RefetchButtonProps) {
  const { t } = useTranslation('common')

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      className={className}
      disabled={disabled ?? isFetching}
      onClick={() => void onRefetch()}
      {...props}
    >
      <RefreshCw className={cn(isFetching && 'animate-spin')} aria-hidden />
      {label ?? t('refetch')}
    </Button>
  )
}
