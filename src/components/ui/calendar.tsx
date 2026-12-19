import { DayPicker } from 'react-day-picker'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from 'cn'

export type CalendarProps = React.ComponentProps<typeof DayPicker>

export function Calendar({ className, classNames, showOutsideDays = true, ...props }: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn('p-3', className)}
      classNames={{
        months:              'flex flex-col sm:flex-row gap-4',
        month:               'flex flex-col gap-4',
        caption:             'flex justify-center pt-1 relative items-center w-full',
        caption_label:       'text-sm font-semibold text-neutral-800',
        nav:                 'flex items-center gap-1',
        nav_button:          'flex size-7 items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:border-orange-400 hover:text-orange-500 transition-colors',
        nav_button_previous: 'absolute left-1',
        nav_button_next:     'absolute right-1',
        table:               'w-full border-collapse',
        head_row:            'flex',
        head_cell:           'text-neutral-400 rounded-md w-8 font-normal text-[0.8rem] text-center',
        row:                 'flex w-full mt-1',
        cell:                cn(
          'relative p-0 text-center text-sm focus-within:relative focus-within:z-20',
          '[&:has([aria-selected])]:bg-orange-50',
          '[&:has([aria-selected].day-range-end)]:rounded-r-lg',
          '[&:has([aria-selected].day-range-start)]:rounded-l-lg',
          '[&:has([aria-selected].day-outside)]:bg-orange-50/50',
        ),
        day:                 'flex size-8 items-center justify-center rounded-lg text-xs font-medium text-neutral-700 hover:bg-orange-50 hover:text-orange-600 transition-colors aria-selected:opacity-100',
        day_range_start:     'day-range-start bg-orange-500 text-white hover:bg-orange-600 hover:text-white rounded-lg',
        day_range_end:       'day-range-end bg-orange-500 text-white hover:bg-orange-600 hover:text-white rounded-lg',
        day_selected:        'bg-orange-500 text-white hover:bg-orange-600 hover:text-white',
        day_today:           'border border-orange-300 font-bold text-orange-600',
        day_outside:         'day-outside text-neutral-300 aria-selected:text-orange-300',
        day_disabled:        'text-neutral-300 opacity-50 cursor-not-allowed',
        day_range_middle:    'aria-selected:bg-orange-50 aria-selected:text-orange-700',
        day_hidden:          'invisible',
        ...classNames,
      }}
      components={{
        IconLeft:  () => <ChevronLeft  className="size-4" />,
        IconRight: () => <ChevronRight className="size-4" />,
      }}
      {...props}
    />
  )
}
