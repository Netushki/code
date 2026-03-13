import { Tabs, TabsList, TabsTrigger } from "@/shared/ui/kit/tabs";
import { ImagesIcon, ListIcon } from "lucide-react";

export type ViewMode = "list" | "cards";

export const ViewModeToggle = ({
  value,
  onChange,
}: {
  value: ViewMode;
  onChange: (value: ViewMode) => void;
}) => {
  return (
    <Tabs defaultValue={value} onValueChange={(e) => onChange(e as ViewMode)}>
      <TabsList>
        <TabsTrigger
          value="list"
          className="hover:scale-110 transition-transform duration-200"
        >
          <ListIcon />
        </TabsTrigger>
        <TabsTrigger
          value="cards"
          className="hover:scale-110 transition-transform duration-200"
        >
          <ImagesIcon />
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};
