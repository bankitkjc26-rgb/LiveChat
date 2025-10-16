import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getBots } from "@/lib/apis/bot/getBots.api";
import { updateBot } from "@/lib/apis/bot/updateBot.api";
import { IGetBotsParams, IUpdateBotRequest } from "@/lib/types/bot";

export const useGetBots = (params: IGetBotsParams = {}) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["bots", params],
    queryFn: () => getBots(axiosInstance, params),
  });
};

export const useUpdateBot = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateBotRequest }) => updateBot(axiosInstance, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["bots"] });
      toast.success("Cập nhật bot thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi cập nhật bot");
    },
  });
};
