import { useDebouncedValue } from "@/shared/lib/react";
import { Button } from "@/shared/ui/kit/button";
import { DropdownMenuItem } from "@/shared/ui/kit/dropdown-menu";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useBoardsFilters } from "./model/use-boards-filters";
import { useBoardsList } from "./model/use-boards-list";
import { useCreateBoard } from "./model/use-create-board";
import { useDeleteBoard } from "./model/use-delete-board";
import { useUpdateFavorite } from "./model/use-update-favorite";
import { BoardsFavoriteToggle } from "./ui/boards-favorite-toggle";
import { BoardsListCard } from "./ui/boards-list-card";
import { BoardsListItem } from "./ui/boards-list-item";
import {
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutFilters,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { BoardsListSearch } from "./ui/boards-list-search";
import { BoardsListSort } from "./ui/boards-list-sort";
import { type ViewMode, ViewModeToggle } from "./ui/view-mode-toggle";

const BoardsListPage = () => {
  const boardsFilters = useBoardsFilters();
  const boardsQuery = useBoardsList({
    sort: boardsFilters.sort,
    search: useDebouncedValue(boardsFilters.search, 300),
    isFavorite: boardsFilters.tabValue === "favorites" ? true : undefined,
  });

  const deleteBoard = useDeleteBoard();
  const updateFavorite = useUpdateFavorite();
  const createBoard = useCreateBoard();
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <BoardsListLayout
      header={
        <BoardsListLayoutHeader
          title="Доски"
          description="Здесь вы можете просматривать и управлять своими досками"
          actions={
            <Button
              disabled={createBoard.isPending}
              onClick={() => createBoard.createBoard()}
            >
              <PlusIcon />
              Создать доску
            </Button>
          }
        />
      }
      filters={
        <BoardsListLayoutFilters
          sort={
            <BoardsListSort
              value={boardsFilters.sort}
              onChange={(value) => boardsFilters.setSort(value)}
            />
          }
          filters={
            <BoardsListSearch
              value={boardsFilters.search}
              onChange={boardsFilters.setSearch}
            />
          }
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
            return boardsQuery.boards.map((board) => (
              <BoardsListItem
                key={board.id}
                board={board}
                rightActions={
                  <BoardsFavoriteToggle
                    isFavorite={updateFavorite.isOptimisticFavorite(board)}
                    onToggle={() => updateFavorite.toggle(board)}
                  />
                }
                menuActions={
                  <DropdownMenuItem
                    className="text-destructive focus:text-destructive-foreground focus:bg-destructive/10 hover:bg-destructive/10 cursor-pointer"
                    disabled={deleteBoard.getIsPending(board.id)}
                    onClick={() => deleteBoard.deleteBoard(board.id)}
                  >
                    Удалить
                  </DropdownMenuItem>
                }
              />
            ));
          }}
          renderGrid={() => {
            return boardsQuery.boards.map((board) => (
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
            ));
          }}
        />
      }
    />
  );
};

export const Component = BoardsListPage;
