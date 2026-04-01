import type {ExtractJobListCommand} from '@/application/job/extract-job-list'
import {useState} from 'react'
import {FiArrowLeft, FiSearch} from 'react-icons/fi'
import {Button} from '../atoms/Button'
import {Input} from '../atoms/Input'
import {Select} from '../atoms/Select'
import {Toggle} from '../atoms/Toggle'
import {ChipGroup} from '../molecules/ChipGroup'
import {FormField} from '../molecules/FormField'

const DATE_OPTIONS = [
  {label: 'A qualquer momento', value: ''},
  {label: 'Últimas 24 horas', value: 'r86400'},
  {label: 'Última semana', value: 'r604800'},
  {label: 'Último mês', value: 'r2592000'},
]

const SORT_OPTIONS = [
  {label: 'Mais recentes', value: 'DD'},
  {label: 'Mais relevantes', value: 'R'},
]

const EXPERIENCE_OPTIONS = [
  {label: 'Estágio', value: '1'},
  {label: 'Assistente', value: '2'},
  {label: 'Júnior', value: '3'},
  {label: 'Pleno-sênior', value: '4'},
  {label: 'Diretor', value: '5'},
  {label: 'Executivo', value: '6'},
]

const JOB_TYPE_OPTIONS = [
  {label: 'Tempo integral', value: 'F'},
  {label: 'Meio período', value: 'P'},
  {label: 'Contrato', value: 'C'},
  {label: 'Estágio', value: 'I'},
  {label: 'Outro', value: 'O'},
]

const WORK_MODEL_OPTIONS = [
  {label: 'Presencial', value: '1'},
  {label: 'Remoto', value: '3'},
  {label: 'Híbrido', value: '2'},
]

export function JobSearchForm({
  onSubmit,
  onBack
}: {
  onSubmit: (command: ExtractJobListCommand) => void
  onBack: () => void
}) {
  const [command, setCommand] = useState<ExtractJobListCommand>({sortBy: 'DD'})

  function toggleMulti<T extends string>(
    key: keyof ExtractJobListCommand,
    value: T,
  ) {
    setCommand(prev => {
      const current = (prev[key] as T[] | undefined) ?? []
      const next = current.includes(value)
        ? current.filter(v => v !== value)
        : [...current, value]
      return {...prev, [key]: next}
    })
  }

  function getSelected<T extends string>(key: keyof ExtractJobListCommand): T[] {
    return (command[key] as T[] | undefined) ?? []
  }

  return (
    <div className="flex flex-col gap-4 p-4">

      <FormField label="Cargo / Empresa">
        <Input
          placeholder="Ex: Desenvolvedor React"
          value={command.keywords ?? ''}
          onChange={e => setCommand(p => ({...p, keywords: e.target.value}))}
        />
      </FormField>

      <FormField label="Localização">
        <Input
          placeholder="Ex: São Paulo, SP"
          value={command.location ?? ''}
          onChange={e => setCommand(p => ({...p, location: e.target.value}))}
        />
      </FormField>

      <FormField label="Classificar por">
        <ChipGroup
          options={SORT_OPTIONS}
          selected={[command.sortBy ?? 'DD']}
          onChange={v => setCommand(p => ({...p, sortBy: v as ExtractJobListCommand['sortBy']}))}
        />
      </FormField>

      <FormField label="Data do anúncio">
        <Select
          value={command.datePosted ?? ''}
          onChange={e => setCommand(p => ({...p, datePosted: e.target.value as ExtractJobListCommand['datePosted']}))}
        >
          {DATE_OPTIONS.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </Select>
      </FormField>

      <FormField label="Nível de experiência">
        <ChipGroup
          options={EXPERIENCE_OPTIONS}
          selected={getSelected('experienceLevel')}
          onChange={v => toggleMulti('experienceLevel', v)}
        />
      </FormField>

      <FormField label="Tipo de vaga">
        <ChipGroup
          options={JOB_TYPE_OPTIONS}
          selected={getSelected('jobType')}
          onChange={v => toggleMulti('jobType', v)}
        />
      </FormField>

      <FormField label="Modelo de trabalho">
        <ChipGroup
          options={WORK_MODEL_OPTIONS}
          selected={getSelected('workModel')}
          onChange={v => toggleMulti('workModel', v)}
        />
      </FormField>

      <FormField label="Opções adicionais">
        <Toggle
          label="Candidatura simplificada"
          checked={command.easyApply ?? false}
          onChange={v => setCommand(p => ({...p, easyApply: v}))}
        />
        <Toggle
          label="Tem verificações"
          checked={command.hasVerifications ?? false}
          onChange={v => setCommand(p => ({...p, hasVerifications: v}))}
        />
      </FormField>

      <div className="flex gap-2 pt-1">
        <Button variant="outline" full onClick={onBack}>
          <FiArrowLeft className="mr-2" />
          Voltar
        </Button>
        <Button full onClick={() => onSubmit(command)}>
          <FiSearch className="mr-2" />
          Extrair vagas
        </Button>
      </div>

    </div>
  )
}