import { Trash, Pencil } from "lucide-react";
import { BoardsFavoriteToggle } from "../ui/boards-favorite-toggle";
import { BoardsListCard } from "../ui/boards-list-card";
import { useDeleteBoard } from "../model/use-delete-board";
import { useUpdateFavorite } from "../model/use-update-favorite";
import { useRenameBoard } from "../model/use-rename-board";
import type { ApiSchemas } from "@/shared/api/schema";
import { DeleteConfirmDialog } from "@/shared/ui/kit/dialog";
import { RenameBoardDialog } from "@/shared/ui/kit/rename-dialog";
import { useState } from "react";

export const BoardCard = ({ board }: { board: ApiSchemas["Board"] }) => {
  const deleteBoard = useDeleteBoard();
  const updateFavorite = useUpdateFavorite();
  const renameBoard = useRenameBoard();
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);

  return (
    <>
      <BoardsListCard
        key={board.id}
        board={board}
        rightTopActions={
          <div className="flex items-center gap-2">
            <BoardsFavoriteToggle
              isFavorite={updateFavorite.isOptimisticFavorite(board)}
              onToggle={() => updateFavorite.toggle(board)}
            />
            <button
              disabled={renameBoard.getIsPending(board.id)}
              onClick={() => setIsRenameDialogOpen(true)}
              className="flex items-center justify-center text-gray-500 hover:text-blue-500 transition-colors cursor-pointer"
            >
              <Pencil className="h-5 w-5" />
            </button>
            <button
              disabled={deleteBoard.getIsPending(board.id)}
              onClick={() => setIsDeleteDialogOpen(true)}
              className="flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
            >
              <Trash className="h-5 w-5" />
            </button>
          </div>
        }
      />
      <RenameBoardDialog
        isOpen={isRenameDialogOpen}
        onConfirm={(name) => {
          renameBoard.renameBoard(board.id, name);
          setIsRenameDialogOpen(false);
        }}
        onCancel={() => setIsRenameDialogOpen(false)}
        currentName={board.name}
      />
      <DeleteConfirmDialog
        isOpen={isDeleteDialogOpen}
        onConfirm={() => {
          deleteBoard.deleteBoard(board.id);
          setIsDeleteDialogOpen(false);
        }}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </>
  );
};
