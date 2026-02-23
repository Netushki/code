import { useDebouncedValue } from "@/shared/lib/react";
import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { Card, CardFooter, CardHeader } from "@/shared/ui/kit/card";
import { Switch } from "@/shared/ui/kit/switch";
import { PlusIcon, StarIcon } from "lucide-react";
import { useCallback, useState } from "react";
import { Link, href } from "react-router-dom";
import {
  BoardsListLayout,
  BoardsListLayoutFilters,
  BoardsListLayoutHeader,
} from "./boards-list-layout";
import { BoardsListSearch } from "./boards-list-search";
import { BoardsListSort } from "./boards-list-sort";
import { useBoardsFilters } from "./use-boards-filters";
import { useBoardsList } from "./use-boards-list";
import { useCreateBoard } from "./use-create-board";
import { useDeleteBoard } from "./use-delete-board";
import { useUpdateFavorite } from "./use-update-favorite";
import { type ViewMode, ViewModeToggle } from "./view-mode-toggle";

const BoardsListPage = () => {
  const boardsFilters = useBoardsFilters();
  const boardsQuery = useBoardsList({
    sort: boardsFilters.sort,
    search: useDebouncedValue(boardsFilters.search, 300),
    isFavorite: boardsFilters.tabValue === "favorites" ? true : undefined,
  });

  const { fetchNextPage, hasNextPage } = boardsQuery;

  const sentinelRef = useCallback(
    (node: HTMLDivElement | null) => {
      if (!node || !hasNextPage) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            fetchNextPage();
          }
        },
        { threshold: 0.5 },
      );

      observer.observe(node);
      return () => observer.disconnect();
    },
    [fetchNextPage, hasNextPage],
  );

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
        boardsQuery.isPending ? (
          <div className="text-center py-10">Загрузка...</div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {boardsQuery.boards.map((board) => (
                <Card key={board.id} className="relative">
                  <div className="absolute top-2 right-2 flex items-center gap-2">
                    <Switch
                      checked={updateFavorite.isOptimisticFavorite(board)}
                      onCheckedChange={() => updateFavorite.toggle(board)}
                    />
                    <span className="text-sm text-gray-500">
                      <StarIcon />
                    </span>
                  </div>
                  <CardHeader>
                    <div className="flex flex-col gap-2">
                      <Button
                        asChild
                        variant="link"
                        className="text-left justify-start h-auto p-0"
                      >
                        <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
                          <span className="text-xl font-medium">
                            {board.name}
                          </span>
                        </Link>
                      </Button>
                      <div className="text-sm text-gray-500">
                        Создано:{" "}
                        {new Date(board.createdAt).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        Последнее открытие:{" "}
                        {new Date(board.lastOpenedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </CardHeader>
                  <CardFooter>
                    <Button
                      variant="destructive"
                      disabled={deleteBoard.getIsPending(board.id)}
                      onClick={() => deleteBoard.deleteBoard(board.id)}
                    >
                      Удалить
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            {boardsQuery.boards.length === 0 && !boardsQuery.isPending && (
              <div className="text-center py-10">Доски не найдены</div>
            )}
            {boardsQuery.hasNextPage && (
              <div
                ref={sentinelRef}
                className="text-center py-8 h-20 flex items-center justify-center"
              >
                {boardsQuery.isFetchingNextPage
                  ? "Загрузка дополнительных досок..."
                  : null}
              </div>
            )}
          </>
        )
      }
    />
  );
};

export const Component = BoardsListPage;
