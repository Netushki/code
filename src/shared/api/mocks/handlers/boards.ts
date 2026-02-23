import { delay, HttpResponse } from "msw";
import type { ApiSchemas } from "../../schema";
import { http } from "../http";
import { verifyTokenOrThrow } from "../session";

// Генерация 1000 досок
const generateBoards = (): ApiSchemas["Board"][] => {
  const boardNames = [
    "Маркетинговая кампания",
    "Дорожная карта продукта",
    "Система дизайна",
    "Планирование команды",
    "Обзор бюджета",
    "Стратегия контента",
    "Мозговой штурм функций",
    "Исследование пользователей",
    "Спринт разработки",
    "Тестирование QA",
    "Сроки проекта",
    "Отзывы клиентов",
    "Конвейер продаж",
    "Анализ конкурентов",
    "Руководство по бренду",
    "План социальных сетей",
    "Панель аналитики",
    "Документация API",
    "Аудит безопасности",
    "Оптимизация производительности",
  ];

  const boards: ApiSchemas["Board"][] = [];
  for (let i = 1; i <= 1000; i++) {
    const baseNameIndex = (i - 1) % boardNames.length;
    const baseName = boardNames[baseNameIndex];
    const suffix = Math.floor((i - 1) / boardNames.length) + 1;

    boards.push({
      id: `board-${i}`,
      name: suffix === 1 ? baseName : `${baseName} ${suffix}`,
      createdAt: new Date(
        Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      updatedAt: new Date(
        Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      lastOpenedAt: new Date(
        Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000,
      ).toISOString(),
      isFavorite: Math.random() > 0.8,
    });
  }
  return boards;
};

const boards = generateBoards();

export const boardsHandlers = [
  http.get("/boards", async (ctx) => {
    await verifyTokenOrThrow(ctx.request);

    const url = new URL(ctx.request.url);
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 10);
    const search = url.searchParams.get("search");
    const isFavorite = url.searchParams.get("isFavorite");
    const sort = url.searchParams.get("sort");

    let filteredBoards = [...boards];

    // фильтрация по поиску
    if (search) {
      filteredBoards = filteredBoards.filter((board) =>
        board.name.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // фильтрация по избранному
    if (isFavorite === "true") {
      filteredBoards = filteredBoards.filter((board) => board.isFavorite);
    } else if (isFavorite === "false") {
      filteredBoards = filteredBoards.filter((board) => !board.isFavorite);
    }

    // сортировка
    if (sort === "name") {
      filteredBoards.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "createdAt") {
      filteredBoards.sort((a, b) => a.createdAt.localeCompare(b.createdAt));
    } else if (sort === "updatedAt") {
      filteredBoards.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
    } else if (sort === "lastOpenedAt") {
      filteredBoards.sort((a, b) =>
        a.lastOpenedAt.localeCompare(b.lastOpenedAt),
      );
    }

    const total = filteredBoards.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedBoards = filteredBoards.slice(startIndex, endIndex);

    return HttpResponse.json({
      list: paginatedBoards,
      total,
      totalPages,
    });
  }),

  http.get("/boards/{boardId}", async ({ params, request }) => {
    await verifyTokenOrThrow(request);
    const { boardId } = params;
    const board = boards.find((b) => b.id === boardId);
    if (!board) {
      return HttpResponse.json(
        { message: "Board not found", code: "NOT_FOUND" },
        { status: 404 },
      );
    }
    board.lastOpenedAt = new Date().toISOString();
    return HttpResponse.json(board);
  }),

  http.post("/boards", async (ctx) => {
    await verifyTokenOrThrow(ctx.request);

    const now = new Date().toISOString();
    const board: ApiSchemas["Board"] = {
      id: crypto.randomUUID(),
      name: "Новая доска",
      createdAt: now,
      updatedAt: now,
      lastOpenedAt: now,
      isFavorite: false,
    };

    boards.push(board);
    return HttpResponse.json(board, { status: 201 });
  }),

  http.put("/boards/{boardId}/rename", async ({ params, request }) => {
    await verifyTokenOrThrow(request);
    const { boardId } = params;
    const board = boards.find((b) => b.id === boardId);

    if (!board) {
      return HttpResponse.json(
        { message: "Board not found", code: "NOT_FOUND" },
        { status: 404 },
      );
    }

    const data = await request.json();
    if ("name" in data) {
      board.name = data.name;
    }
    board.updatedAt = new Date().toISOString();

    return HttpResponse.json(board, { status: 201 });
  }),

  http.put("/boards/{boardId}/favorite", async ({ params, request }) => {
    await verifyTokenOrThrow(request);
    const { boardId } = params;
    const board = boards.find((b) => b.id === boardId);

    if (!board) {
      return HttpResponse.json(
        { message: "Board not found", code: "NOT_FOUND" },
        { status: 404 },
      );
    }

    const data = await request.json();
    if ("isFavorite" in data) {
      board.isFavorite = data.isFavorite;
    }
    board.updatedAt = new Date().toISOString();

    return HttpResponse.json(board, { status: 201 });
  }),

  http.delete("/boards/{boardId}", async ({ params, request }) => {
    await verifyTokenOrThrow(request);
    const { boardId } = params;
    const index = boards.findIndex((board) => board.id === boardId);
    await delay(1000);
    if (index === -1) {
      return HttpResponse.json(
        { message: "Board not found", code: "NOT_FOUND" },
        { status: 404 },
      );
    }
    boards.splice(index, 1);
    return new HttpResponse(null, { status: 204 });
  }),
];
