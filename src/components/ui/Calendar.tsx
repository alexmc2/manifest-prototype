import type { JSX } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DayPicker, type DayPickerProps } from 'react-day-picker';
import { cn } from '../../lib/classNames';

type CalendarProps = DayPickerProps & {
  className?: string;
};

export function Calendar({
  className,
  classNames,
  ...props
}: CalendarProps): JSX.Element {
  return (
    <DayPicker
      className={cn('p-0', className)}
      classNames={{
        root: 'w-full',
        months: 'flex flex-col',
        month: 'space-y-4',
        month_caption: 'flex h-9 items-center justify-center',
        caption_label: 'text-sm font-semibold',
        nav: 'absolute left-0 right-0 top-0 flex items-center justify-between',
        button_previous:
          'flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border bg-bg-input text-text-secondary transition hover:bg-bg-hover hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-50',
        button_next:
          'flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-border bg-bg-input text-text-secondary transition hover:bg-bg-hover hover:text-text-primary disabled:cursor-not-allowed disabled:opacity-50',
        month_grid: 'w-full border-collapse space-y-1',
        weekdays: 'flex',
        weekday:
          'w-9 rounded-md text-center text-[0.8rem] font-medium text-text-muted',
        week: 'mt-2 flex w-full',
        day: 'h-9 w-9 p-0 text-center text-sm',
        day_button:
          'flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-sm transition hover:bg-bg-hover hover:text-text-primary focus:bg-bg-hover focus:text-text-primary focus:outline-none',
        selected:
          '[&>button]:bg-primary [&>button]:text-primary-foreground [&>button]:hover:bg-primary-hover [&>button]:focus:bg-primary-hover',
        today:
          '[&>button]:border [&>button]:border-primary/60 [&>button]:font-semibold',
        outside:
          'text-text-muted opacity-50 [&>button]:hover:bg-transparent',
        disabled:
          'text-text-muted opacity-50 [&>button]:cursor-not-allowed [&>button]:hover:bg-transparent',
        hidden: 'invisible',
        ...classNames,
      }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === 'left' ? (
            <ChevronLeft className="h-4 w-4" />
          ) : (
            <ChevronRight className="h-4 w-4" />
          ),
      }}
      showOutsideDays
      {...props}
    />
  );
}
