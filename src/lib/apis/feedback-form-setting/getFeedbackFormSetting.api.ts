import { AxiosInstance } from "axios";
import { IFeedbackForm } from "@/lib/types/feedback-form";

/**
 * API function để lấy cài đặt feedback form
 */
export const getFeedbackFormSetting = async (axiosInstance: AxiosInstance): Promise<IFeedbackForm> => {
  const response = await axiosInstance.get<IFeedbackForm>("/feedback-form-setting");
  return response.data;
};
