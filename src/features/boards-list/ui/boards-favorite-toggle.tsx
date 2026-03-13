import { cn } from "@/shared/lib/utils";
import { Star } from "lucide-react";

interface FavoriteToggleProps {
  isFavorite: boolean;
  onToggle: () => void;
}

export const BoardsFavoriteToggle = ({
  isFavorite,
  onToggle,
}: FavoriteToggleProps) => {
  return (
    <button
      onClick={onToggle}
      className="flex items-center justify-center text-gray-500 hover:text-yellow-500 transition-colors cursor-pointer"
    >
      <Star
        className={cn(
          "h-5 w-5",
          isFavorite && "fill-yellow-500 text-yellow-500",
        )}
      />
    </button>
  );
};
