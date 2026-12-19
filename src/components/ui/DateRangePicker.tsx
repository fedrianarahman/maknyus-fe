/**
 * DateRangePicker — shadcn Popover + Calendar (react-day-picker range mode).
 * Trigger: pill button showing selected range or placeholder.
 * value/onChange: { from?: Date; to?: Date }
 */
import { format } from 'date-fns'
import { id } from 'date-fns/locale'
import { CalendarDays, X } from 'lucide-react'
import type { DateRange } from 'react-day-picker'
import { Calendar } from './calendar'
import { Popover, PopoverContent, PopoverTrigger } from './popover'
import { cn } from 'cn'

interface Props {
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
  placeholder?: string
  className?: string
  align?: 'start' | 'center' | 'end'
}

function formatRange(range: DateRange | undefined): string {
  if (!range?.from) return ''
  const from = format(range.from, 'd MMM yyyy', { locale: id })
  if (!range.to) return from
  const to = format(range.to, 'd MMM yyyy', { locale: id })
  return `${from} — ${to}`
}

export function DateRangePicker({
  value,
  onChange,
  placeholder = 'Pilih rentang tanggal',
  className,
  align = 'end',
}: Props) {
  const hasValue = !!value?.from

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'flex h-8 items-center gap-2 rounded border bg-neutral-50 px-2.5 text-xs transition-colors outline-none',
            hasValue
              ? 'border-orange-400 text-neutral-800'
              : 'border-neutral-200 text-neutral-400 hover:border-neutral-300',
            className,
          )}
        >
          <CalendarDays className="size-3.5 shrink-0 text-neutral-400" />
          <span className={hasValue ? 'text-neutral-800' : 'text-neutral-400'}>
            {hasValue ? formatRange(value) : placeholder}
          </span>
          {hasValue && (
            <span
              role="button"
              tabIndex={0}
              onClick={e => { e.stopPropagation(); onChange(undefined) }}
              onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onChange(undefined) } }}
              className="ml-1 flex size-4 items-center justify-center rounded-full bg-neutral-200 text-neutral-500 hover:bg-orange-100 hover:text-orange-600 transition-colors"
            >
              <X className="size-2.5" />
            </span>
          )}
        </button>
      </PopoverTrigger>

      <PopoverContent align={align} className="p-0">
        <Calendar
          mode="range"
          selected={value}
          onSelect={onChange}
          numberOfMonths={2}
          defaultMonth={value?.from}
          initialFocus
        />
      </PopoverContent>
    </Popover>
  )
}
