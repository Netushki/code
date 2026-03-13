import type { ApiSchemas } from "@/shared/api/schema";

type BoardsGroup = {
  title: string;
  items: ApiSchemas["Board"][];
};

export const useRecentGroups = (
  boards: ApiSchemas["Board"][],
): BoardsGroup[] => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const twoDaysAgo = new Date(today);
  twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

  const thirtyDaysAgo = new Date(today);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const groups: Record<string, ApiSchemas["Board"][]> = {
    Сегодня: [],
    Вчера: [],
    "Прошлый месяц": [],
    Другое: [],
  };

  boards.forEach((board) => {
    const lastOpenedAt = new Date(board.lastOpenedAt);
    lastOpenedAt.setHours(0, 0, 0, 0);

    let groupTitle: string;
    if (lastOpenedAt.toDateString() === today.toDateString()) {
      groupTitle = "Сегодня";
    } else if (lastOpenedAt.toDateString() === yesterday.toDateString()) {
      groupTitle = "Вчера";
    } else if (lastOpenedAt > thirtyDaysAgo) {
      groupTitle = "Прошлый месяц";
    } else {
      groupTitle = "Другое";
    }

    groups[groupTitle].push(board);
  });

  const groupOrder = ["Сегодня", "Вчера", "Прошлый месяц", "Другое"];

  return groupOrder
    .map((title) => ({
      title,
      items: groups[title].sort(
        (a, b) =>
          new Date(b.lastOpenedAt).getTime() -
          new Date(a.lastOpenedAt).getTime(),
      ),
    }))
    .filter((group) => group.items.length > 0);
};
