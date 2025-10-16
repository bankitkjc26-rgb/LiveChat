import { AxiosInstance } from "axios";
import { IFeedbackForm } from "@/lib/types/feedback-form";
import { IUpdateFeedbackFormSettingRequest } from "@/lib/types/feedback-form";

/**
 * API function để cập nhật cài đặt feedback form
 */
export const updateFeedbackFormSetting = async (
  axiosInstance: AxiosInstance,
  data: IUpdateFeedbackFormSettingRequest,
): Promise<IFeedbackForm> => {
  const response = await axiosInstance.patch<IFeedbackForm>("/feedback-form-setting", data);
  return response.data;
};
