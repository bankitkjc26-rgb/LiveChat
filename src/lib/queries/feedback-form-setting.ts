import { getFeedbackFormSetting } from "@/lib/apis/feedback-form-setting/getFeedbackFormSetting.api";
import { updateFeedbackFormSetting } from "@/lib/apis/feedback-form-setting/updateFeedbackFormSetting.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { IUpdateFeedbackFormSettingRequest } from "@/lib/types/feedback-form";
import { toast } from "sonner";

/**
 * Hook để lấy cài đặt feedback form
 */
export const useGetFeedbackFormSetting = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["feedback-form-setting"],
    queryFn: () => getFeedbackFormSetting(axiosInstance),
  });
};

/**
 * Hook để cập nhật cài đặt feedback form
 */
export const useUpdateFeedbackFormSetting = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: IUpdateFeedbackFormSettingRequest) => updateFeedbackFormSetting(axiosInstance, data),
    onSuccess: (data) => {
      queryClient.setQueryData(["feedback-form-setting"], data);
      queryClient.invalidateQueries({ queryKey: ["feedback-form-setting"] });

      toast.success("Cập nhật cài đặt đánh giá thành công!");
    },
  });
};
