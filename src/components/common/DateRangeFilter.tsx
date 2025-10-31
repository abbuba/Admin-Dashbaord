// src/components/common/DateRangeFilter.tsx

import React, { useState } from 'react';
import { format } from 'date-fns';
import { Calendar as CalendarIcon } from 'lucide-react';
import { DateRange } from 'react-day-picker';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

type Preset = '7' | '30' | '90' | 'custom';

export const DateRangeFilter: React.FC = () => {
  const [preset, setPreset] = useState<Preset>('30');
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(new Date().setDate(new Date().getDate() - 30)),
    to: new Date(),
  });

  const handlePresetChange = (value: string) => {
    const newPreset = value as Preset;
    setPreset(newPreset);

    if (newPreset !== 'custom') {
      const days = parseInt(newPreset, 10);
      setDate({
        from: new Date(new Date().setDate(new Date().getDate() - days)),
        to: new Date(),
      });
    }
    // If 'custom', we just let the Popover render
  };

  // This is a custom trigger component to make the Popover work with an 'asChild' prop
  const CustomTrigger = React.forwardRef<
    HTMLButtonElement,
    React.HTMLAttributes<HTMLButtonElement>
  >(({ ...props }, ref) => (
    <Button
      id="date"
      variant={'outline'}
      className={cn(
        'w-full justify-start text-left font-normal h-9 text-sm sm:w-[240px]',
        !date && 'text-muted-foreground',
      )}
      ref={ref}
      {...props}
    >
      <CalendarIcon className="mr-2 h-4 w-4" />
      {date?.from ? (
        date.to ? (
          <>
            {format(date.from, 'LLL dd, y')} - {format(date.to, 'LLL dd, y')}
          </>
        ) : (
          format(date.from, 'LLL dd, y')
        )
      ) : (
        <span>Pick a date range</span>
      )}
    </Button>
  ));
  
  CustomTrigger.displayName = 'CustomTrigger';

  return (
    <div className="flex flex-col sm:flex-row gap-2">
      <Select value={preset} onValueChange={handlePresetChange}>
        <SelectTrigger className="w-full sm:w-[130px] h-9 text-sm">
          <SelectValue placeholder="Select range" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7">Last 7 days</SelectItem>
          <SelectItem value="30">Last 30 days</SelectItem>
          <SelectItem value="90">Last 90 days</SelectItem>
          <SelectItem value="custom">Custom</SelectItem>
        </SelectContent>
      </Select>
      
      {/* === THIS IS THE FIX === */}
      {/* The calendar popover is now conditionally rendered */}
      {/* It will only appear when 'custom' is selected, preventing the new box */}
      {preset === 'custom' && (
        <Popover>
          <PopoverTrigger asChild>
            <CustomTrigger />
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              initialFocus
              mode="range"
              defaultMonth={date?.from}
              selected={date}
              onSelect={setDate}
              numberOfMonths={2}
            />
          </PopoverContent>
        </Popover>
      )}
      {/* === END OF FIX === */}
    </div>
  );
};
