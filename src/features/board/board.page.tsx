import { useParams } from "react-router-dom";
import type { PathParam } from "react-router-dom";
import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { useBoard } from "./model/use-board";
import { ChevronLeft, Trash, Pencil, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "@/shared/ui/kit/skeleton";
import { useState } from "react";
import { DeleteConfirmDialog } from "@/shared/ui/kit/dialog";
import { RenameBoardDialog } from "@/shared/ui/kit/rename-dialog";
import { useDeleteBoard } from "@/features/boards-list/model/use-delete-board";
import { useRenameBoard } from "@/features/boards-list/model/use-rename-board";
import { useUpdateFavorite } from "@/features/boards-list/model/use-update-favorite";

const BoardPage = () => {
  const { boardId } = useParams<PathParam<typeof ROUTES.BOARD>>();
  const { data: board, isLoading } = useBoard(boardId!);
  const navigate = useNavigate();
  const deleteBoard = useDeleteBoard();
  const renameBoard = useRenameBoard();
  const updateFavorite = useUpdateFavorite();

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isRenameDialogOpen, setIsRenameDialogOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="container mx-auto p-4">
        <div className="mb-4">
          <Skeleton className="h-10 w-24" />
        </div>
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!board) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center py-10">
          <h2 className="text-2xl font-bold mb-2">Доска не найдена</h2>
          <Button
            onClick={() => navigate(ROUTES.BOARDS)}
            className="cursor-pointer"
          >
            Вернуться к доскам
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <Button
        onClick={() => navigate(-1)}
        variant="ghost"
        className="mb-6 cursor-pointer hover:bg-accent hover:scale-105 transition-transform duration-200"
      >
        <ChevronLeft className="h-4 w-4 mr-2" />
        Назад
      </Button>

      <div className="bg-card border border-border rounded-lg p-6 shadow-lg">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{board.name}</h1>
            <div className="text-sm text-muted-foreground">
              <div>
                Создано: {new Date(board.createdAt).toLocaleDateString()}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => updateFavorite.toggle(board)}
              className="flex items-center justify-center text-gray-500 hover:text-yellow-500 transition-colors cursor-pointer"
            >
              <Star
                className={`h-5 w-5 ${board.isFavorite ? "fill-yellow-500 text-yellow-500" : ""}`}
              />
            </button>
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
        </div>

        <div className="border-t border-border pt-6">
          <div className="mt-4 text-center py-10 border border-dashed border-border rounded-lg">
            <p className="text-muted-foreground">ID доски: {board.id}</p>
          </div>
        </div>
      </div>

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
          navigate(ROUTES.BOARDS);
        }}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </div>
  );
};

export const Component = BoardPage;
