import { Button } from "@/shared/ui/kit/button";
import { useState } from "react";
import { useBoardsList } from "./model/use-boards-list";
import { useDeleteBoard } from "./model/use-delete-board";
import { useUpdateFavorite } from "./model/use-update-favorite";
import { BoardsFavoriteToggle } from "./ui/boards-favorite-toggle";
import { BoardsListCard } from "./ui/boards-list-card";
import {
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { type ViewMode, ViewModeToggle } from "./ui/view-mode-toggle";

const BoardsListPage = () => {
  const boardsQuery = useBoardsList({
    isFavorite: true,
  });

  const deleteBoard = useDeleteBoard();
  const updateFavorite = useUpdateFavorite();
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <BoardsListLayout
      header={
        <BoardsListLayoutHeader
          title="Избранные доски"
          description="Здесь вы можете просматривать и управлять своими избранными досками"
          actions={
            <ViewModeToggle
              value={viewMode}
              onChange={(value) => setViewMode(value)}
            />
          }
        />
      }
      List={
        <BoardsListLayoutContent
          isEmpty={boardsQuery.boards?.length === 0}
          isPending={boardsQuery.isPending}
          isPendingNext={boardsQuery.isFetchingNextPage}
          cursorRef={boardsQuery.cursorRef}
          hasCursor={boardsQuery.hasNextPage}
          mode={viewMode}
          renderList={() => {
            return boardsQuery.boards.map(
              (board) =>
                updateFavorite.isOptimisticFavorite(board) && (
                  <BoardsListCard
                    key={board.id}
                    board={board}
                    rightTopActions={
                      <BoardsFavoriteToggle
                        isFavorite={updateFavorite.isOptimisticFavorite(board)}
                        onToggle={() => updateFavorite.toggle(board)}
                      />
                    }
                    bottomActions={
                      <Button
                        variant="destructive"
                        disabled={deleteBoard.getIsPending(board.id)}
                        onClick={() => deleteBoard.deleteBoard(board.id)}
                      >
                        Удалить
                      </Button>
                    }
                  />
                ),
            );
          }}
          renderGrid={() => {
            return boardsQuery.boards.map(
              (board) =>
                updateFavorite.isOptimisticFavorite(board) && (
                  <BoardsListCard
                    key={board.id}
                    board={board}
                    rightTopActions={
                      <BoardsFavoriteToggle
                        isFavorite={updateFavorite.isOptimisticFavorite(board)}
                        onToggle={() => updateFavorite.toggle(board)}
                      />
                    }
                    bottomActions={
                      <Button
                        variant="destructive"
                        disabled={deleteBoard.getIsPending(board.id)}
                        onClick={() => deleteBoard.deleteBoard(board.id)}
                      >
                        Удалить
                      </Button>
                    }
                  />
                ),
            );
          }}
        />
      }
    />
  );
};

export const Component = BoardsListPage;
