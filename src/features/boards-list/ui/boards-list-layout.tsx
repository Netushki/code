import type { Ref } from "react";
import { Skeleton } from "@/shared/ui/kit/skeleton";
import type { ViewMode } from "./view-mode-toggle";

export const BoardsListLayout = ({
  header,
  filters,
  list,
  sidebar,
}: {
  header: React.ReactNode;
  filters?: React.ReactNode;
  list: React.ReactNode;
  sidebar?: React.ReactNode;
}) => {
  return (
    <div className="flex">
      {sidebar && <div className="shrink-0">{sidebar}</div>}
      <div className="flex-1 container mx-auto p-4">
        {header}
        {filters}
        {list}
      </div>
    </div>
  );
};

export const BoardsListLayoutHeader = ({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && (
          <p className="text-gray-500 whitespace-nowrap">{description}</p>
        )}
      </div>
      {actions}
    </div>
  );
};

export const BoardsListLayoutFilters = ({
  sort,
  filters,
  actions,
}: {
  sort?: React.ReactNode;
  filters?: React.ReactNode;
  actions?: React.ReactNode;
}) => {
  return (
    <div className="flex items-center gap-4 mb-4">
      {filters && (
        <div className="flex items-center gap-2">
          <div className="text-sm text-gray-500 whitespace-nowrap">
            Filter by
          </div>
          {filters}
        </div>
      )}
      {sort && (
        <div className="flex items-center gap-2">
          <div className="text-sm text-gray-500 whitespace-nowrap">Sort by</div>
          {sort}
        </div>
      )}
      {actions && <div className="ml-auto">{actions}</div>}
    </div>
  );
};

export const BoardsListLayoutContent = ({
  children,
  isEmpty,
  isPending,
  isPendingNext,
  cursorRef,
  hasCursor,
  mode,
  renderGrid,
  renderList,
}: {
  children?: React.ReactNode;
  isEmpty?: boolean;
  isPending?: boolean;
  isPendingNext?: boolean;
  cursorRef?: Ref<HTMLDivElement>;
  hasCursor?: boolean;
  mode: ViewMode;
  renderList?: () => React.ReactNode;
  renderGrid?: () => React.ReactNode;
}) => {
  return (
    <div>
      {isPending && <div className="text-center py-10">Загрузка...</div>}
      {mode === "list" && renderList && (
        <BoardsListLayoutList>{renderList?.()}</BoardsListLayoutList>
      )}
      {mode === "cards" && renderGrid && (
        <BoardsListLayoutCards>{renderGrid?.()}</BoardsListLayoutCards>
      )}

      {!isPending && children}

      {isEmpty && !isPending && (
        <div className="text-center py-10">Доски не найдены</div>
      )}
      {hasCursor && (
        <div ref={cursorRef} className="text-center py-8">
          {isPendingNext &&
            {
              list: (
                <div className="flex flex-col gap-2">
                  <Skeleton className="h-10 w-full" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ),
              cards: (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-40 w-full" />
                  <Skeleton className="h-40 w-full" />
                </div>
              ),
            }[mode]}
        </div>
      )}
    </div>
  );
};

export const BoardsListLayoutCards = ({
  children,
}: {
  children?: React.ReactNode;
}) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </div>
  );
};

export const BoardsListLayoutList = ({
  children,
}: {
  children?: React.ReactNode;
}) => {
  return <div className="flex flex-col gap-2">{children}</div>;
};

export function BoardsLayoutContentGroups({
  groups,
  cursorRef,
  hasCursor,
  mode,
}: {
  groups: { title: string; items: React.ReactNode }[];
  cursorRef?: Ref<HTMLDivElement>;
  hasCursor?: boolean;
  mode: ViewMode;
}) {
  return (
    <div className="flex flex-col gap-2">
      {groups.map((group, index) => (
        <div key={group.title}>
          <div className="text-lg font-bold mb-2">{group.title}</div>
          {mode === "list" ? (
            <BoardsListLayoutList>{group.items}</BoardsListLayoutList>
          ) : (
            <BoardsListLayoutCards>{group.items}</BoardsListLayoutCards>
          )}
          {hasCursor && index === groups.length - 1 && (
            <div ref={cursorRef} className="text-center py-8" />
          )}
        </div>
      ))}
    </div>
  );
}
