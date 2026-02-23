import { useParams } from "react-router-dom";
import type { PathParam } from "react-router-dom";
import { ROUTES } from "@/shared/model/routes";

const BoardPage = () => {
  const { boardId } = useParams<PathParam<typeof ROUTES.BOARD>>();
  return <div>Board page {boardId}</div>;
};

export const Component = BoardPage;
