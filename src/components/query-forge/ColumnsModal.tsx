import React, { useState, useMemo } from 'react';
import { Virtuoso } from 'react-virtuoso';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Column, SelectedTable } from '@/hooks/useQueryForgeStore';
interface ColumnsModalProps {
  isOpen: boolean;
  onClose: () => void;
  table: SelectedTable | undefined;
  onSave: (selectedColumns: string[]) => void;
}
export function ColumnsModal({ isOpen, onClose, table, onSave }: ColumnsModalProps) {
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Set<string>>(new Set(table?.selectedColumns || []));
  React.useEffect(() => {
    setSelected(new Set(table?.selectedColumns || []));
  }, [table]);
  const filteredColumns = useMemo(() => {
    if (!table) return [];
    return table.columns.filter(
      (col) =>
        col.name.toLowerCase().includes(search.toLowerCase()) ||
        col.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [table, search]);
  if (!table) return null;
  const handleToggle = (colName: string) => {
    setSelected((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(colName)) {
        newSet.delete(colName);
      } else {
        newSet.add(colName);
      }
      return newSet;
    });
  };
  const handleSelectAll = () => {
    setSelected(new Set(table.columns.map((c) => c.name)));
  };
  const handleDeselectAll = () => {
    setSelected(new Set());
  };
  const handleSave = () => {
    onSave(Array.from(selected));
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Select Columns for "{table.name}"</DialogTitle>
          <DialogDescription>
            Choose the columns you want to include in your query. Total columns: {table.columns.length}.
          </DialogDescription>
        </DialogHeader>
        <div className="flex gap-2 items-center">
          <Input
            placeholder="Search columns..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-grow"
          />
          <Button variant="outline" size="sm" onClick={handleSelectAll}>Select All</Button>
          <Button variant="outline" size="sm" onClick={handleDeselectAll}>Deselect All</Button>
        </div>
        <div className="flex-grow overflow-hidden border rounded-md mt-4">
          <Virtuoso
            style={{ height: '100%' }}
            data={filteredColumns}
            itemContent={(index, col) => (
              <div className="flex items-center gap-4 p-3 border-b">
                <Checkbox
                  id={`col-${col.name}`}
                  checked={selected.has(col.name)}
                  onCheckedChange={() => handleToggle(col.name)}
                />
                <div className="flex-grow">
                  <label htmlFor={`col-${col.name}`} className="font-medium">{col.name}</label>
                  <p className="text-sm text-muted-foreground">{col.description}</p>
                </div>
                <Badge variant="secondary">{col.type}</Badge>
              </div>
            )}
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSave}>Save ({selected.size} selected)</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}