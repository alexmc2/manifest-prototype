import { format } from 'date-fns';
import { CalendarIcon } from 'lucide-react';
import { useState, type JSX } from 'react';
import { cn } from '../lib/classNames';
import { Calendar } from './ui/Calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/Popover';

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
}

export function DatePicker({ value, onChange }: DatePickerProps): JSX.Element {
  const [open, setOpen] = useState(false);
  const selectedDate = parseDate(value);

  const selectDate = (date: Date | undefined) => {
    if (!date) return;

    onChange(formatDateValue(date));
    setOpen(false);
  };

  return (
    <Popover onOpenChange={setOpen} open={open}>
      <PopoverTrigger asChild>
        <button
          className={cn(
            'flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-border bg-bg-input px-3.5 py-3 text-left text-sm text-text-primary outline-none transition-colors hover:bg-bg-hover focus:border-primary/65',
            !selectedDate && 'text-text-muted',
          )}
          type="button"
        >
          <span>
            {selectedDate ? format(selectedDate, 'PPP') : 'Pick a date'}
          </span>
          <CalendarIcon className="h-4 w-4 opacity-60" />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-3">
        <Calendar
          mode="single"
          onSelect={selectDate}
          selected={selectedDate}
        />
      </PopoverContent>
    </Popover>
  );
}

function parseDate(value: string): Date | undefined {
  if (!value) return undefined;

  const [year, month, day] = value.split('-').map(Number);
  if (!year || !month || !day) return undefined;

  return new Date(year, month - 1, day);
}

function formatDateValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}
