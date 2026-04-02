import {Screen} from '@/presentation/ui/screens'
import type {ComponentProps} from 'react'
import {FiBriefcase} from 'react-icons/fi'
import {Button} from '../atoms/Button'

export const FEATURES: Array<{
  id: Screen
  label: string
  icon: React.ReactNode
}> = [{
  id: Screen.JOB_SEARCH_FORM,
  label: 'Extrair vagas',
  icon: <FiBriefcase />,
}]

export function FeatureList({
  onSelect,
  className,
  ...props
}: Omit<ComponentProps<'ul'>, 'onSelect'> & {
  onSelect: (feature: typeof FEATURES[number]) => void
}) {
  return (
    <ul className={`flex flex-col p-2 gap-1 ${className ?? ''}`} {...props}>
      {FEATURES.map(feature => (
        <li key={feature.id}>
          <Button
            variant="ghost"
            full
            className="justify-start gap-3"
            onClick={() => onSelect(feature)}
          >
            <span className="text-base">{feature.icon}</span>
            <span>{feature.label}</span>
          </Button>
        </li>
      ))}
    </ul>
  )
}