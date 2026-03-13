import { useState } from "react";
import { BoardCard } from "./compose/board-card";
import { BoardItem } from "./compose/board-item";
import { useBoardsList } from "./model/use-boards-list";
import { useRecentGroups } from "./model/use-recent-groups";
import {
  BoardsLayoutContentGroups,
  BoardsListLayout,
  BoardsListLayoutContent,
  BoardsListLayoutHeader,
} from "./ui/boards-list-layout";
import { type ViewMode, ViewModeToggle } from "./ui/view-mode-toggle";
import { BoardsSidebar } from "./ui/boards-sidebar";

const BoardsListPage = () => {
  const boardsQuery = useBoardsList({
    sort: "lastOpenedAt",
  });

  const boards = boardsQuery.boards;

  const [viewMode, setViewMode] = useState<ViewMode>("list");

  const recentGroups = useRecentGroups(boards);

  if (boardsQuery.isPending) {
    return (
      <BoardsListLayout
        sidebar={<BoardsSidebar />}
        header={
          <BoardsListLayoutHeader
            title="Последние доски"
            description="Здесь вы можете просматривать и управлять своими последними досками"
            actions={
              <ViewModeToggle
                value={viewMode}
                onChange={(value) => setViewMode(value)}
              />
            }
          />
        }
        list={<div className="text-center py-10">Загрузка...</div>}
      />
    );
  }

  if (boardsQuery.boards.length === 0) {
    return (
      <BoardsListLayout
        sidebar={<BoardsSidebar />}
        header={
          <BoardsListLayoutHeader
            title="Последние доски"
            description="Здесь вы можете просматривать и управлять своими последними досками"
            actions={
              <ViewModeToggle
                value={viewMode}
                onChange={(value) => setViewMode(value)}
              />
            }
          />
        }
        list={<div className="text-center py-10">Доски не найдены</div>}
      />
    );
  }

  return (
    <BoardsListLayout
      sidebar={<BoardsSidebar />}
      header={
        <BoardsListLayoutHeader
          title="Последние доски"
          description="Здесь вы можете просматривать и управлять своими последними досками"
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
        >
          <BoardsLayoutContentGroups
            groups={recentGroups.map((group) => ({
              items: {
                list: group.items.map((board) => (
                  <BoardItem key={board.id} board={board} />
                )),
                cards: group.items.map((board) => (
                  <BoardCard key={board.id} board={board} />
                )),
              }[viewMode],
              title: group.title,
            }))}
            mode={viewMode}
          />
        </BoardsListLayoutContent>
      }
    />
  );
};

export const Component = BoardsListPage;
