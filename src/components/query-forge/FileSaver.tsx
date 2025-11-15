import React from 'react';
import { Check, ChevronsUpDown, PlusCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserFile } from '@/hooks/useQueryForgeStore';
interface FileSaverProps {
  saveToFile: boolean;
  toggleSaveToFile: (save: boolean) => void;
  userFiles: UserFile[];
  selectedFile: UserFile | null;
  setSelectedFile: (file: UserFile | null) => void;
  createNewFile: (fileName: string) => void;
}
export function FileSaver({
  saveToFile,
  toggleSaveToFile,
  userFiles,
  selectedFile,
  setSelectedFile,
  createNewFile,
}: FileSaverProps) {
  const [open, setOpen] = React.useState(false);
  const [newFileName, setNewFileName] = React.useState('');
  const handleCreateFile = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newFileName.trim()) {
      createNewFile(newFileName.trim());
      setNewFileName('');
      setOpen(false);
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2">
        <Checkbox id="save-file" checked={saveToFile} onCheckedChange={(checked) => toggleSaveToFile(!!checked)} />
        <Label htmlFor="save-file" className="font-medium">
          Save this query result to a file?
        </Label>
      </div>
      {saveToFile && (
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
            >
              {selectedFile ? selectedFile.name : 'Select or create a file...'}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
            <Command>
              <CommandInput placeholder="Search files..." />
              <div className="p-2 border-b">
                <Input
                  placeholder="Create new file and press Enter"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  onKeyDown={handleCreateFile}
                />
              </div>
              <CommandList>
                <CommandEmpty>No file found.</CommandEmpty>
                <CommandGroup>
                  {userFiles.map((file) => (
                    <CommandItem
                      key={file.id}
                      value={file.name}
                      onSelect={() => {
                        setSelectedFile(file);
                        setOpen(false);
                      }}
                    >
                      <Check
                        className={cn(
                          'mr-2 h-4 w-4',
                          selectedFile?.id === file.id ? 'opacity-100' : 'opacity-0'
                        )}
                      />
                      {file.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}