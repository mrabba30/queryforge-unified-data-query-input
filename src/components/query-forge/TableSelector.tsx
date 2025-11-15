import React, { useState, useMemo } from 'react';
import { AlertTriangle, Columns, CalendarClock, CheckCircle2 } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Input } from '@/components/ui/input';
import { SelectedTable, Table } from '@/hooks/useQueryForgeStore';
import { validateTableAgainstRange } from '@/lib/validation';
import { DateRange } from 'react-day-picker';
import { ColumnsModal } from './ColumnsModal';
import { TimeRangePicker } from './TimeRangePicker';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
const MAX_TABLES = 80;
interface TableSelectorProps {
  allTables: Table[];
  selectedTables: Record<string, SelectedTable>;
  globalRange: DateRange | undefined;
  toggleTableSelection: (table: Table, isSelected: boolean) => void;
  setOverrideRange: (tableId: string, range: DateRange | null) => void;
  setSelectedColumns: (tableId: string, columnNames: string[]) => void;
}
export function TableSelector({
  allTables,
  selectedTables,
  globalRange,
  toggleTableSelection,
  setOverrideRange,
  setSelectedColumns,
}: TableSelectorProps) {
  const [search, setSearch] = useState('');
  const [modalTableId, setModalTableId] = useState<string | null>(null);
  const selectedCount = Object.keys(selectedTables).length;
  const filteredAndGroupedTables = useMemo(() => {
    const filtered = allTables.filter(
      (t) =>
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase())
    );
    return filtered.reduce((acc, table) => {
      const category = table.category || 'Uncategorized';
      if (!acc[category]) acc[category] = [];
      acc[category].push(table);
      return acc;
    }, {} as Record<string, Table[]>);
  }, [allTables, search]);
  const categories = Object.keys(filteredAndGroupedTables);
  const handleColumnSave = (columnNames: string[]) => {
    if (modalTableId) {
      setSelectedColumns(modalTableId, columnNames);
    }
  };
  return (
    <TooltipProvider>
      <div className="space-y-4">
        <div className="flex items-center gap-4">
          <Input
            placeholder="Search tables..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow"
          />
          <div className="text-sm font-medium text-muted-foreground whitespace-nowrap">
            Selected: {selectedCount} / {MAX_TABLES}
          </div>
        </div>
        <div className="border rounded-md max-h-[400px] overflow-y-auto">
          <Accordion type="multiple" defaultValue={categories} className="w-full">
            {categories.map((category) => (
              <AccordionItem value={category} key={category}>
                <AccordionTrigger className="px-4 py-2 text-sm font-semibold bg-muted/50">
                  {category} ({filteredAndGroupedTables[category].length})
                </AccordionTrigger>
                <AccordionContent className="p-0">
                  <div className="divide-y">
                    {filteredAndGroupedTables[category].map((table) => {
                      const isSelected = !!selectedTables[table.id];
                      const canSelectMore = selectedCount < MAX_TABLES;
                      const validation = validateTableAgainstRange(table, globalRange);
                      const currentTableState = selectedTables[table.id];
                      return (
                        <div key={table.id} className="flex items-start gap-4 p-4 hover:bg-accent/50 transition-colors">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <div className="pt-1">
                                <Checkbox
                                  checked={isSelected}
                                  onCheckedChange={(checked) => toggleTableSelection(table, !!checked)}
                                  disabled={!isSelected && !canSelectMore}
                                />
                              </div>
                            </TooltipTrigger>
                            {!isSelected && !canSelectMore && (
                              <TooltipContent>
                                <p>Maximum number of tables ({MAX_TABLES}) selected.</p>
                              </TooltipContent>
                            )}
                          </Tooltip>
                          <div className="flex-grow">
                            <h4 className="font-semibold">{table.name}</h4>
                            <p className="text-sm text-muted-foreground">{table.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                              {!validation.ok && isSelected && (
                                <Badge variant="destructive" className="items-center gap-1">
                                  <AlertTriangle className="h-3 w-3" /> Incompatible Range
                                </Badge>
                              )}
                              {validation.ok && isSelected && (
                                <Badge variant="secondary" className="items-center gap-1 text-green-600">
                                  <CheckCircle2 className="h-3 w-3" /> Compatible
                                </Badge>
                              )}
                              {currentTableState?.overriddenRange && (
                                <Badge variant="outline">
                                  Range Overridden: {format(currentTableState.overriddenRange.from!, 'MMM d')} - {format(currentTableState.overriddenRange.to!, 'MMM d')}
                                </Badge>
                              )}
                            </div>
                          </div>
                          {isSelected && (
                            <div className="flex items-center gap-1">
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button variant="ghost" size="icon" onClick={() => setModalTableId(table.id)}>
                                    <Columns className="h-4 w-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>
                                  <p>Configure Columns ({currentTableState?.selectedColumns.length}/{table.columns.length})</p>
                                </TooltipContent>
                              </Tooltip>
                              {table.supportsTimeRange && (
                                <Popover>
                                  <PopoverTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                      <CalendarClock className="h-4 w-4" />
                                    </Button>
                                  </PopoverTrigger>
                                  <PopoverContent className="w-auto p-0">
                                    <div className="p-4 space-y-2">
                                      <h4 className="font-medium">Override Time Range</h4>
                                      <p className="text-sm text-muted-foreground">
                                        Set a specific time range for "{table.name}".
                                      </p>
                                      <TimeRangePicker
                                        range={currentTableState?.overriddenRange || undefined}
                                        setRange={(range) => setOverrideRange(table.id, range || null)}
                                      />
                                      <Button size="sm" variant="outline" className="w-full" onClick={() => setOverrideRange(table.id, null)}>Reset to Global</Button>
                                    </div>
                                  </PopoverContent>
                                </Popover>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <ColumnsModal
          isOpen={!!modalTableId}
          onClose={() => setModalTableId(null)}
          table={modalTableId ? selectedTables[modalTableId] : undefined}
          onSave={handleColumnSave}
        />
      </div>
    </TooltipProvider>
  );
}