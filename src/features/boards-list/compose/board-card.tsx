import { Trash } from "lucide-react";
import { BoardsFavoriteToggle } from "../ui/boards-favorite-toggle";
import { BoardsListCard } from "../ui/boards-list-card";
import { useDeleteBoard } from "../model/use-delete-board";
import { useUpdateFavorite } from "../model/use-update-favorite";
import type { ApiSchemas } from "@/shared/api/schema";

export const BoardCard = ({ board }: { board: ApiSchemas["Board"] }) => {
  const deleteBoard = useDeleteBoard();
  const updateFavorite = useUpdateFavorite();

  return (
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
            disabled={deleteBoard.getIsPending(board.id)}
            onClick={() => deleteBoard.deleteBoard(board.id)}
            className="flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors"
          >
            <Trash className="h-5 w-5" />
          </button>
        </div>
      }
    />
  );
};
