import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { IS_MOCK_DATA } from "@/lib/constants/config";

export const logout = async (axiosInstance: AxiosInstance) => {
  if (IS_MOCK_DATA) {
    return getMockLogout();
  }

  const response: IApiResponse<void> = await axiosInstance.post("/auth/logout");
  return response.data;
};

// Mock function
const getMockLogout = async (): Promise<void> => {
  try {
    // Trong mock, logout luôn thành công
    // Có thể thêm logic xóa token khỏi localStorage nếu cần
    console.log("Mock logout successful");
    return;
  } catch (error) {
    console.error("Error in mock logout:", error);
    throw new Error("Failed to logout");
  }
};
