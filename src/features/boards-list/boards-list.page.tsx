import { useDebouncedValue } from "@/shared/lib/react";
import { Button } from "@/shared/ui/kit/button";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { BoardCard } from "./compose/board-card";
import { BoardItem } from "./compose/board-item";
import { useBoardsFilters } from "./model/use-boards-filters";
import { useBoardsList } from "./model/use-boards-list";
import { useCreateBoard } from "./model/use-create-board";
import {
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutFilters,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { BoardsListSearch } from "./ui/boards-list-search";
import { BoardsListSort } from "./ui/boards-list-sort";
import { BoardsSidebar } from "./ui/boards-sidebar";
import { type ViewMode, ViewModeToggle } from "./ui/view-mode-toggle";

const BoardsListPage = () => {
  const boardsFilters = useBoardsFilters();
  const boardsQuery = useBoardsList({
    sort: boardsFilters.sort,
    search: useDebouncedValue(boardsFilters.search, 300),
    isFavorite: boardsFilters.tabValue === "favorites" ? true : undefined,
  });

  const createBoard = useCreateBoard();
  const [viewMode, setViewMode] = useState<ViewMode>("list");

  return (
    <BoardsListLayout
      sidebar={<BoardsSidebar />}
      header={
        <BoardsListLayoutHeader
          title="Доски"
          description="Здесь вы можете просматривать и управлять своими досками"
          actions={
            <Button
              disabled={createBoard.isPending}
              onClick={() => createBoard.createBoard()}
              className="hover:scale-105 transition-transform duration-200 active:scale-95"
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
      list={
        <BoardsListLayoutContent
          isEmpty={boardsQuery.boards?.length === 0}
          isPending={boardsQuery.isPending}
          isPendingNext={boardsQuery.isFetchingNextPage}
          cursorRef={boardsQuery.cursorRef}
          hasCursor={boardsQuery.hasNextPage}
          mode={viewMode}
          renderList={() => {
            return boardsQuery.boards.map((board) => (
              <BoardItem key={board.id} board={board} />
            ));
          }}
          renderGrid={() => {
            return boardsQuery.boards.map((board) => (
              <BoardCard key={board.id} board={board} />
            ));
          }}
        />
      }
    />
  );
};

export const Component = BoardsListPage;
