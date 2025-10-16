import { updateWidgetSetting } from "@/lib/apis/widget-setting/updateWidgetSetting.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { IWidget } from "@/lib/types/widget";
import { toast } from "sonner";
import { getWidgetSettingPublic } from "@/lib/apis/widget-setting/getWidgetSettringPublic.api";

export const useGetWidgetSetting = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["widget-setting"],
    queryFn: () => getWidgetSettingPublic(axiosInstance),
  });
};

export const useUpdateWidgetSetting = () => {
  const { axiosInstance } = useAxios();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (config: Partial<IWidget>) => updateWidgetSetting(axiosInstance, config),
    onSuccess: (data) => {
      queryClient.setQueryData(["widget-setting"], data);
      queryClient.invalidateQueries({ queryKey: ["widget-setting"] });

      toast.success("Cập nhật cấu hình widget thành công!");
    },
  });
};
