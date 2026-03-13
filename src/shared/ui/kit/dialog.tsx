import { Button } from "@/shared/ui/kit/button";

interface DeleteConfirmDialogProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  message?: string;
}

export function DeleteConfirmDialog({
  isOpen,
  onConfirm,
  onCancel,
  title = "Подтверждение удаления",
  message = "Вы действительно хотите удалить доску?",
}: DeleteConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-in fade-in duration-200">
      <div
        className="fixed inset-0 bg-black/50 animate-in fade-in duration-200"
        onClick={onCancel}
      />
      <div className="relative bg-card p-6 rounded-lg shadow-lg max-w-md w-full mx-4 animate-in zoom-in-95 duration-200">
        <h2 className="text-lg font-semibold mb-2">{title}</h2>
        <p className="text-muted-foreground mb-6">{message}</p>
        <div className="flex justify-end gap-3">
          <Button
            variant="outline"
            onClick={onCancel}
            className="cursor-pointer"
          >
            Отмена
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            className="cursor-pointer hover:bg-red-700 text-white"
          >
            Удалить
          </Button>
        </div>
      </div>
    </div>
  );
}
