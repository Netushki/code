import { rqClient } from "@/shared/api/instance";

export const useBoard = (boardId: string) => {
  return rqClient.useQuery("get", "/boards/{boardId}", {
    params: { path: { boardId } },
  });
};
