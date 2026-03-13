import "react-router";

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  BOARDS: "/boards",
  RECENT_BOARDS: "/boards/recent",
  FAVORITE_BOARDS: "/boards/favorite",
  BOARD: "/boards/:boardId",
} as const;

export type Pages = {
  [ROUTES.BOARD]: {
    params: {
      boardId: string;
    };
  };
};

declare module "react-router" {
  interface Register {
    pages: Pages;
  }
}
