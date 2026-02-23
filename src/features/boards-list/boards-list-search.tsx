import { Input } from "@/shared/ui/kit/input";
import React from "react";

interface BoardsListSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export const BoardsListSearch: React.FC<BoardsListSearchProps> = ({
  value,
  onChange,
}) => {
  return (
    <Input
      id="search"
      placeholder="Введите название доски..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full"
    />
  );
};
