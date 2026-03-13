import { rqClient } from "@/shared/api/instance";
import { useQueryClient } from "@tanstack/react-query";

export const useRenameBoard = () => {
  const queryClient = useQueryClient();
  const renameBoardMutation = rqClient.useMutation(
    "put",
    "/boards/{boardId}/rename",
    {
      onSettled: async () => {
        await queryClient.invalidateQueries(
          rqClient.queryOptions("get", "/boards"),
        );
      },
    },
  );
  return {
    renameBoard: (boardId: string, name: string) =>
      renameBoardMutation.mutate({
        params: { path: { boardId } },
        body: { name },
      }),
    getIsPending: (boardId: string) =>
      renameBoardMutation.isPending &&
      renameBoardMutation.variables?.params?.path?.boardId === boardId,
  };
};
