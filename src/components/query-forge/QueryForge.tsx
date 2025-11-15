import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQueryForgeStore } from '@/hooks/useQueryForgeStore';
import { TimeRangePicker } from './TimeRangePicker';
import { ValueTypeSelector } from './ValueTypeSelector';
import { TableSelector } from './TableSelector';
import { FileSaver } from './FileSaver';
import { mockValueTypes, mockTables, mockUserFiles } from '@/lib/mock-data';
import { validateValue } from '@/lib/validation';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Search, X } from 'lucide-react';
export function QueryForge() {
  const isPanelOpen = useQueryForgeStore((s) => s.isPanelOpen);
  const setPanelOpen = useQueryForgeStore((s) => s.setPanelOpen);
  const globalRange = useQueryForgeStore((s) => s.globalRange);
  const setGlobalRange = useQueryForgeStore((s) => s.setGlobalRange);
  const valueType = useQueryForgeStore((s) => s.valueType);
  const setValueType = useQueryForgeStore((s) => s.setValueType);
  const value = useQueryForgeStore((s) => s.value);
  const setValue = useQueryForgeStore((s) => s.setValue);
  const selectedTables = useQueryForgeStore((s) => s.selectedTables);
  const toggleTableSelection = useQueryForgeStore((s) => s.toggleTableSelection);
  const setOverrideRange = useQueryForgeStore((s) => s.setOverrideRange);
  const setSelectedColumns = useQueryForgeStore((s) => s.setSelectedColumns);
  const saveToFile = useQueryForgeStore((s) => s.saveToFile);
  const toggleSaveToFile = useQueryForgeStore((s) => s.toggleSaveToFile);
  const userFiles = useQueryForgeStore((s) => s.userFiles);
  const selectedFile = useQueryForgeStore((s) => s.selectedFile);
  const setSelectedFile = useQueryForgeStore((s) => s.setSelectedFile);
  const createNewFile = useQueryForgeStore((s) => s.createNewFile);
  const isValueValid = validateValue(value, valueType?.validationRegex);
  const selectedCount = Object.keys(selectedTables).length;
  const isQueryReady = globalRange && valueType && value && isValueValid && selectedCount > 0;
  const renderSummary = () => (
    <div className="flex items-center gap-2 flex-wrap text-sm text-muted-foreground">
      {globalRange?.from ? (
        <Badge variant="secondary">{format(globalRange.from, 'MMM d')} - {globalRange.to ? format(globalRange.to, 'MMM d') : ''}</Badge>
      ) : (
        <span>Time range</span>
      )}
      <Separator orientation="vertical" className="h-4" />
      {valueType ? <Badge variant="secondary">{valueType.label}</Badge> : <span>Value type</span>}
      <Separator orientation="vertical" className="h-4" />
      {value ? <Badge variant="secondary" className="truncate max-w-xs">{value}</Badge> : <span>Value</span>}
      <Separator orientation="vertical" className="h-4" />
      <span>Selected: {selectedCount}/80 tables</span>
    </div>
  );
  return (
    <div className="relative w-full">
      <div
        onClick={() => setPanelOpen(true)}
        className={cn(
          "w-full rounded-lg border bg-background p-2 shadow-sm transition-all duration-300 cursor-pointer",
          isPanelOpen ? "ring-2 ring-primary ring-offset-2" : "hover:shadow-md"
        )}
      >
        <div className="flex items-center gap-4 px-2">
          <Search className="h-5 w-5 text-muted-foreground" />
          <div className="flex-grow">{renderSummary()}</div>
          <Button size="sm" disabled={!isQueryReady}>Run Query</Button>
        </div>
      </div>
      <AnimatePresence>
        {isPanelOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full z-10"
          >
            <div className="w-full rounded-xl border bg-card text-card-foreground shadow-xl bg-query-panel-gradient p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">Build Your Query</h2>
                <Button variant="ghost" size="icon" onClick={() => setPanelOpen(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-8">
                {/* Step 1: Global Time Range */}
                <section>
                  <Label className="text-lg font-semibold">1. Global Time Range</Label>
                  <p className="text-sm text-muted-foreground mb-2">This range applies to all selected tables unless overridden.</p>
                  <TimeRangePicker range={globalRange} setRange={setGlobalRange} />
                </section>
                <Separator />
                {/* Step 2 & 3: Value Type and Input */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-lg font-semibold">2. Value Type</Label>
                    <p className="text-sm text-muted-foreground mb-2">Select the type of value to search for.</p>
                    <ValueTypeSelector valueTypes={mockValueTypes} selectedType={valueType} setSelectedType={setValueType} />
                  </div>
                  <div>
                    <Label htmlFor="value-input" className="text-lg font-semibold">3. Value Input</Label>
                    <p className="text-sm text-muted-foreground mb-2">Enter the value to query.</p>
                    <Input
                      id="value-input"
                      placeholder={valueType?.placeholder || 'Select a value type first'}
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      disabled={!valueType}
                      className={cn(value && !isValueValid && 'border-destructive ring-2 ring-destructive/50')}
                    />
                    {valueType?.example && <p className="text-xs text-muted-foreground mt-1">Example: {valueType.example}</p>}
                  </div>
                </section>
                <Separator />
                {/* Step 4: Table Selection */}
                <section>
                  <Label className="text-lg font-semibold">4. Table + Column Selection</Label>
                  <p className="text-sm text-muted-foreground mb-2">Select up to 80 tables. All columns are selected by default.</p>
                  <TableSelector
                    allTables={mockTables}
                    selectedTables={selectedTables}
                    globalRange={globalRange}
                    toggleTableSelection={toggleTableSelection}
                    setOverrideRange={setOverrideRange}
                    setSelectedColumns={setSelectedColumns}
                  />
                </section>
                <Separator />
                {/* Step 5: File Saving */}
                <section>
                  <Label className="text-lg font-semibold">5. File Saving</Label>
                  <p className="text-sm text-muted-foreground mb-2">Optionally save the query results to a new or existing file.</p>
                  <FileSaver
                    saveToFile={saveToFile}
                    toggleSaveToFile={toggleSaveToFile}
                    userFiles={mockUserFiles}
                    selectedFile={selectedFile}
                    setSelectedFile={setSelectedFile}
                    createNewFile={createNewFile}
                  />
                </section>
                <Separator />
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setPanelOpen(false)}>Close</Button>
                  <Button disabled={!isQueryReady}>Run Query</Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}