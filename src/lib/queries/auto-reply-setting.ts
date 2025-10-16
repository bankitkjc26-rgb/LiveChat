import { getAutoReplySetting } from "@/lib/apis/auto-reply-setting/getAutoReplySetting.api";
import { updateAutoReplySetting } from "@/lib/apis/auto-reply-setting/updateAutoReplySetting.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { IUpdateAutoReplySettingRequest } from "@/lib/types/auto-reply-setting";
import { toast } from "sonner";

/**
 * Hook để lấy cài đặt auto reply
 */
export const useGetAutoReplySetting = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["auto-reply-setting"],
    queryFn: () => getAutoReplySetting(axiosInstance),
  });
};

/**
 * Hook để cập nhật cài đặt auto reply
 */
export const useUpdateAutoReplySetting = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IUpdateAutoReplySettingRequest) => updateAutoReplySetting(axiosInstance, data),
    onSuccess: (data) => {
      queryClient.setQueryData(["auto-reply-setting"], data);
      queryClient.invalidateQueries({ queryKey: ["auto-reply-setting"] });

      toast.success("Cập nhật cài đặt auto reply thành công!");
    },
  });
};
