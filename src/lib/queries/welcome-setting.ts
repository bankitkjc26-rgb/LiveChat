import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getWelcomeSetting } from "@/lib/apis/welcome-setting/getWelcomeSetting.api";
import { updateWelcomeSetting } from "@/lib/apis/welcome-setting/updateWelcomeSetting.api";
import { IWelcomeSetting } from "@/lib/types/welcome-setting";
import { toast } from "sonner";

export const useGetWelcomeSetting = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["welcome-setting"],
    queryFn: () => getWelcomeSetting(axiosInstance),
  });
};

export const useUpdateWelcomeSetting = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<IWelcomeSetting>) => updateWelcomeSetting(axiosInstance, data),
    onSuccess: (data) => {
      // Cập nhật cache
      queryClient.setQueryData(["welcome-setting"], data);
      toast.success("Cập nhật cài đặt màn hình chào mừng thành công!");
    },
    onError: (error) => {
      console.error("Error updating welcome setting:", error);
      toast.error("Có lỗi xảy ra khi cập nhật cài đặt màn hình chào mừng");
    },
  });
};
