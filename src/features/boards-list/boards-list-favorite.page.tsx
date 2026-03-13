import { useState } from "react";
import { useBoardsList } from "./model/use-boards-list";
import {
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { type ViewMode, ViewModeToggle } from "./ui/view-mode-toggle";
import { BoardCard } from "./compose/board-card";
import { BoardItem } from "./compose/board-item";

const BoardsListPage = () => {
  const boardsQuery = useBoardsList({
    isFavorite: true,
  });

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
            return boardsQuery.boards.map((board) => (
              <BoardItem board={board} />
            ));
          }}
          renderGrid={() => {
            return boardsQuery.boards.map((board) => (
              <BoardCard board={board} />
            ));
          }}
        />
      }
    />
  );
};

export const Component = BoardsListPage;
