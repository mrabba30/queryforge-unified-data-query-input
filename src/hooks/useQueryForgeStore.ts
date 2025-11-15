import { create } from 'zustand';
import { immer } from 'zustand/middleware/immer';
import { DateRange } from 'react-day-picker';
import { addDays, subDays } from 'date-fns';
import { mockUserFiles } from '@/lib/mock-data';
// Data Structures
export interface Column {
  name: string;
  type: 'datetime' | 'string' | 'int' | 'float' | 'boolean' | 'json';
  description: string;
}
export interface Table {
  id: string;
  name: string;
  description: string;
  category: 'System Tables' | 'User Data' | 'Saved Files / Records' | string;
  dataSource?: string;
  supportsTimeRange: boolean;
  allowedRanges: string[];
  suggestedRange: string;
  columns: Column[];
}
export interface SelectedTable extends Table {
  selected: boolean;
  overriddenRange: DateRange | null;
  selectedColumns: string[]; // array of column names
}
export interface ValueType {
  id: string;
  label: string;
  validationRegex?: string;
  placeholder?: string;
  example?: string;
}
export interface UserFile {
  id: string;
  name: string;
}
// State
export interface QueryForgeState {
  globalRange: DateRange | undefined;
  valueType: ValueType | null;
  value: string;
  selectedTables: Record<string, SelectedTable>;
  saveToFile: boolean;
  userFiles: UserFile[];
  selectedFile: UserFile | null;
  isPanelOpen: boolean;
}
// Actions
export interface QueryForgeActions {
  setGlobalRange: (range: DateRange | undefined) => void;
  setValueType: (valueType: ValueType | null) => void;
  setValue: (value: string) => void;
  toggleTableSelection: (table: Table, isSelected: boolean) => void;
  setOverrideRange: (tableId: string, range: DateRange | null) => void;
  setSelectedColumns: (tableId: string, columnNames: string[]) => void;
  toggleSaveToFile: (save: boolean) => void;
  setSelectedFile: (file: UserFile | null) => void;
  createNewFile: (fileName: string) => void;
  setPanelOpen: (isOpen: boolean) => void;
  getFilteredTables: (allTables: Table[]) => Table[];
}
export type QueryForgeStore = QueryForgeState & QueryForgeActions;
export const useQueryForgeStore = create<QueryForgeStore>()(
  immer((set, get) => ({
    // State
    globalRange: { from: subDays(new Date(), 6), to: new Date() },
    valueType: null,
    value: '',
    selectedTables: {},
    saveToFile: false,
    userFiles: mockUserFiles, // Initialize with mock data
    selectedFile: null,
    isPanelOpen: false,
    // Actions
    setPanelOpen: (isOpen) => set({ isPanelOpen: isOpen }),
    setGlobalRange: (range) => set({ globalRange: range }),
    setValueType: (valueType) => set({ valueType, value: '' }), // Reset value on type change
    setValue: (value) => set({ value }),
    toggleTableSelection: (table, isSelected) => {
      set((state) => {
        if (isSelected) {
          state.selectedTables[table.id] = {
            ...table,
            selected: true,
            overriddenRange: null,
            selectedColumns: table.columns.map((c) => c.name), // Select all by default
          };
        } else {
          delete state.selectedTables[table.id];
        }
      });
    },
    setOverrideRange: (tableId, range) => {
      set((state) => {
        if (state.selectedTables[tableId]) {
          state.selectedTables[tableId].overriddenRange = range;
        }
      });
    },
    setSelectedColumns: (tableId, columnNames) => {
      set((state) => {
        if (state.selectedTables[tableId]) {
          state.selectedTables[tableId].selectedColumns = columnNames;
        }
      });
    },
    toggleSaveToFile: (save) => set({ saveToFile: save, selectedFile: null }), // Reset file on toggle
    setSelectedFile: (file) => set({ selectedFile: file }),
    createNewFile: (fileName) => {
      set((state) => {
        const newFile = { id: `file-${Date.now()}`, name: fileName };
        state.userFiles.push(newFile);
        state.selectedFile = newFile;
      });
    },
    getFilteredTables: (allTables) => {
      const { valueType } = get();
      if (!valueType) {
        return allTables;
      }
      // This is where filtering logic would go based on valueType.
      // For now, we return all tables as a placeholder.
      return allTables;
    },
  }))
);