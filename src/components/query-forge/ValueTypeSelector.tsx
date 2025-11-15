import React from 'react';
import { Check, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ValueType } from '@/hooks/useQueryForgeStore';
interface ValueTypeSelectorProps {
  valueTypes: ValueType[];
  selectedType: ValueType | null;
  setSelectedType: (type: ValueType | null) => void;
}
export function ValueTypeSelector({ valueTypes, selectedType, setSelectedType }: ValueTypeSelectorProps) {
  const [open, setOpen] = React.useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between"
        >
          {selectedType ? selectedType.label : 'Select value type...'}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
        <Command>
          <CommandInput placeholder="Search value type..." />
          <CommandList>
            <CommandEmpty>No value type found.</CommandEmpty>
            <CommandGroup>
              {valueTypes.map((type) => (
                <CommandItem
                  key={type.id}
                  value={type.label}
                  onSelect={() => {
                    setSelectedType(type.id === selectedType?.id ? null : type);
                    setOpen(false);
                  }}
                >
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      selectedType?.id === type.id ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  {type.label}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}