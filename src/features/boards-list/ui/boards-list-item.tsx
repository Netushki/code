import { ROUTES } from "@/shared/model/routes";
import { Button } from "@/shared/ui/kit/button";
import { Link, href } from "react-router-dom";

interface BoardsListItemProps {
  board: {
    id: string;
    name: string;
    createdAt: string;
    lastOpenedAt: string;
  };
  rightActions?: React.ReactNode;
}

export function BoardsListItem({ board, rightActions }: BoardsListItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 border-b last:border-b-0 hover:bg-accent/50 transition-colors duration-200">
      <div className="flex-grow min-w-0">
        <Button
          asChild
          variant="link"
          className="text-left justify-start h-auto p-0"
        >
          <Link to={href(ROUTES.BOARD, { boardId: board.id })}>
            <span className="text-lg font-medium truncate block hover:text-primary transition-colors">
              {board.name}
            </span>
          </Link>
        </Button>

        <div className="flex gap-4 text-sm text-gray-500 mt-1">
          <div>Создано: {new Date(board.createdAt).toLocaleDateString()}</div>
          <div>
            Последнее открытие:{" "}
            {new Date(board.lastOpenedAt).toLocaleDateString()}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">{rightActions}</div>
    </div>
  );
}
