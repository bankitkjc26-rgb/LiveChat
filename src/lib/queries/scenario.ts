import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getScenarios, IGetScenariosParams } from "@/lib/apis/scenario/getScenarios.api";
import { getScenarioById } from "@/lib/apis/scenario/getScenarioById.api";
import { createScenario, ICreateScenarioRequest } from "@/lib/apis/scenario/createScenario.api";
import { updateScenario, IUpdateScenarioRequest } from "@/lib/apis/scenario/updateScenario.api";
import { deleteScenario } from "@/lib/apis/scenario/deleteScenario.api";

export const useGetScenarios = (params: IGetScenariosParams = {}) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["scenarios", params],
    queryFn: () => getScenarios(axiosInstance, params),
  });
};

export const useGetScenarioById = (id: string) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["scenario", id],
    queryFn: () => getScenarioById(axiosInstance, id),
    enabled: !!id, // Chỉ chạy khi có id
  });
};

export const useCreateScenario = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateScenarioRequest) => createScenario(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenarios"] });
      toast.success("Tạo kịch bản thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi tạo kịch bản");
    },
  });
};

export const useUpdateScenario = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateScenarioRequest }) => updateScenario(axiosInstance, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenarios"] });
      toast.success("Cập nhật kịch bản thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi cập nhật kịch bản");
    },
  });
};

export const useDeleteScenario = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (id: string) => deleteScenario(axiosInstance, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["scenarios"] });
      toast.success("Xóa kịch bản thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi xóa kịch bản");
    },
  });
};
