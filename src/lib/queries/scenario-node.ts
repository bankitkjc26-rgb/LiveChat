import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import {
  getScenarioNodesByScenarioId,
  IGetScenarioNodesByScenarioIdParams,
} from "@/lib/apis/scenario-node/getScenarioNodesByScenarioId.api";
import { createScenarioNode, ICreateScenarioNodeRequest } from "@/lib/apis/scenario-node/createScenarioNode.api";
import { updateScenarioNode, IUpdateScenarioNodeRequest } from "@/lib/apis/scenario-node/updateScenarioNode.api";
import { deleteScenarioNode } from "@/lib/apis/scenario-node/deleteScenarioNode.api";
import { getScenarioNodeById } from "@/lib/apis/scenario-node/getScenarioNodeById.api";

export const useGetScenarioNodes = (params: IGetScenarioNodesByScenarioIdParams) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["scenario-nodes", params],
    queryFn: () => getScenarioNodesByScenarioId(axiosInstance, params),
  });
};

export const useGetScenarioNodeById = (id: string) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["scenario-node", id],
    queryFn: () => getScenarioNodeById(axiosInstance, id),
    enabled: !!id,
  });
};

export const useCreateScenarioNode = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateScenarioNodeRequest) => createScenarioNode(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenario-nodes"] });
      toast.success("Tạo bước kịch bản thành công!");
    },
  });
};

export const useUpdateScenarioNode = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ nodeId, data }: { nodeId: string; data: IUpdateScenarioNodeRequest }) =>
      updateScenarioNode(axiosInstance, nodeId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenario-nodes"] });
      toast.success("Cập nhật bước kịch bản thành công!");
    },
  });
};

export const useDeleteScenarioNode = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ nodeId }: { nodeId: string }) => deleteScenarioNode(axiosInstance, nodeId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenario-nodes"] });
      toast.success("Xóa bước kịch bản thành công!");
    },
  });
};
