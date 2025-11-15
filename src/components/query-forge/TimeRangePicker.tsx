import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format, subDays, addDays } from 'date-fns';
import { DateRange } from 'react-day-picker';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
interface TimeRangePickerProps {
  range: DateRange | undefined;
  setRange: (range: DateRange | undefined) => void;
  className?: string;
}
const PRESETS = [
  { label: 'Today', range: { from: new Date(), to: new Date() } },
  { label: 'Yesterday', range: { from: subDays(new Date(), 1), to: subDays(new Date(), 1) } },
  { label: 'Last 24 hours', range: { from: subDays(new Date(), 1), to: new Date() } },
  { label: 'Last 7 days', range: { from: subDays(new Date(), 6), to: new Date() } },
  { label: 'Last 30 days', range: { from: subDays(new Date(), 29), to: new Date() } },
];
export function TimeRangePicker({ range, setRange, className }: TimeRangePickerProps) {
  return (
    <div className={cn('grid gap-2', className)}>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            id="date"
            variant="outline"
            className={cn(
              'w-full justify-start text-left font-normal',
              !range && 'text-muted-foreground'
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {range?.from ? (
              range.to ? (
                <>
                  {format(range.from, 'LLL dd, y')} - {format(range.to, 'LLL dd, y')}
                </>
              ) : (
                format(range.from, 'LLL dd, y')
              )
            ) : (
              <span>Pick a date</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0 flex" align="start">
          <div className="flex flex-col space-y-2 p-4 border-r">
            {PRESETS.map(({ label, range }) => (
              <Button key={label} variant="ghost" className="justify-start" onClick={() => setRange(range)}>
                {label}
              </Button>
            ))}
          </div>
          <Calendar
            initialFocus
            mode="range"
            defaultMonth={range?.from}
            selected={range}
            onSelect={setRange}
            numberOfMonths={2}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}