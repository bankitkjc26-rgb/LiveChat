import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getAssignmentModeSetting } from "@/lib/apis/assignment-mode-setting/getAssignmentModeSetting.api";
import { updateAssignmentModeSetting } from "@/lib/apis/assignment-mode-setting/updateAssignmentModeSetting.api";
import { IAssignmentModeSetting } from "@/lib/types/assignment-mode-setting";
import { useAxios } from "@/components/providers/AxiosProvider";

// Hook để lấy cài đặt assignment mode
export const useGetAssignmentModeSetting = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["assignment-mode"],
    queryFn: () => getAssignmentModeSetting(axiosInstance),
  });
};

// Hook để cập nhật cài đặt assignment mode
export const useUpdateAssignmentModeSetting = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: Partial<IAssignmentModeSetting>) => updateAssignmentModeSetting(axiosInstance, data),
    onSuccess: () => {
      // Invalidate và refetch data sau khi cập nhật thành công
      queryClient.invalidateQueries({
        queryKey: ["assignment-mode"],
      });
    },
  });
};
