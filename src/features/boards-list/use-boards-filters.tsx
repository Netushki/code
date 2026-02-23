import { useState } from "react";

export type BoardsSortOption =
  | "createdAt"
  | "updatedAt"
  | "lastOpenedAt"
  | "name";

export type boardsFilters = {
  search: string;
  sort: BoardsSortOption;
  showFavorites: boolean | null;
};

export const useBoardsFilters = () => {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<BoardsSortOption>("lastOpenedAt");
  const [tabValue, setTabValue] = useState<"all" | "favorites">("all");

  return {
    search,
    setSearch,
    sort,
    setSort,
    tabValue,
    setTabValue,
  };
};
