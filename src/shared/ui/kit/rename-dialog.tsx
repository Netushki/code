import { useState } from "react";
import { Button } from "@/shared/ui/kit/button";

interface RenameBoardDialogProps {
  isOpen: boolean;
  onConfirm: (name: string) => void;
  onCancel: () => void;
  currentName?: string;
}

export function RenameBoardDialog({
  isOpen,
  onConfirm,
  onCancel,
  currentName = "",
}: RenameBoardDialogProps) {
  const [name, setName] = useState(currentName);

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (name.trim()) {
      onConfirm(name.trim());
      setName("");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-black/50 animate-in fade-in duration-200"
        onClick={onCancel}
      />
      <div className="relative bg-card p-6 rounded-lg shadow-lg max-w-md w-full mx-4 animate-in zoom-in-95 duration-200">
        <h2 className="text-lg font-semibold mb-2">Переименовать доску</h2>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSubmit();
            }
          }}
          placeholder="Введите новое название"
          className="w-full px-3 py-2 border border-border rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-primary transition-all focus:scale-105"
          autoFocus
        />
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            className="cursor-pointer"
          >
            Отмена
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!name.trim()}
            className="cursor-pointer bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Сохранить
          </Button>
        </div>
      </div>
    </div>
  );
}
