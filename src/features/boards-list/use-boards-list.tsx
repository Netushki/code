import { rqClient } from "@/shared/api/instance";
import { useCallback, type RefCallback } from "react";
type useBoardsListParams = {
  limit?: number;
  isFavorite?: boolean;
  search?: string;
  sort?: "createdAt" | "updatedAt" | "lastOpenedAt" | "name";
};

export const useBoardsList = ({
  limit = 20,
  isFavorite,
  search,
  sort,
}: useBoardsListParams) => {
  const { fetchNextPage, data, isFetchingNextPage, isPending, hasNextPage } =
    rqClient.useInfiniteQuery(
      "get",
      "/boards",
      {
        params: {
          query: {
            page: 1,
            limit,
            isFavorite,
            search,
            sort,
          },
        },
      },
      {
        initialPageParam: 1,
        pageParamName: "page",
        getNextPageParam: (LastPage, _, LastPageParams) =>
          Number(LastPageParams) < LastPage.totalPages
            ? Number(LastPageParams) + 1
            : null,
      },
    );

  const cursorRef: RefCallback<HTMLDivElement> = useCallback(
    (eL: HTMLDivElement | null) => {
      if (!eL) return;

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting) {
            fetchNextPage();
          }
        },
        { threshold: 0.5 },
      );
      observer.observe(eL);
    },
    [fetchNextPage],
  );
  const boards = data?.pages.flatMap((page) => page.list) ?? [];
  return {
    boards,
    cursorRef,
    isFetchingNextPage,
    isPending,
    hasNextPage,
    fetchNextPage,
  };
};
