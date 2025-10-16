import { getUserProfile } from "@/lib/apis/auth/getUserProfile.api";
import { login, ILoginRequest } from "@/lib/apis/auth/login.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { forgotPassword, IForgotPasswordRequest } from "@/lib/apis/auth/forgotPassword.api";
import { IVerifyOTPRequest, verifyOTP } from "@/lib/apis/auth/verifyOTP.api";
import { IResetPasswordRequest } from "@/lib/apis/auth/resetPassword.api";
import { resetPassword } from "@/lib/apis/auth/resetPassword.api";
import { logout } from "@/lib/apis/auth/logout.api";
import { useSessionControl } from "@/components/providers/SessionProvider";
import { updateProfile, IUpdateProfileRequest } from "@/lib/apis/auth/updateProfile.api";
import { changePassword, IChangePasswordRequest } from "@/lib/apis/auth/changePassword.api";

export const useGetUserProfile = (accessToken: string | null) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["user-profile"],
    queryFn: () => getUserProfile(axiosInstance),
    enabled: !!accessToken,
  });
};

export const useLogin = () => {
  const router = useRouter();
  const { axiosInstance } = useAxios();
  const { setAccessToken } = useSessionControl();

  return useMutation({
    mutationFn: (data: ILoginRequest) => login(axiosInstance, data),
    onSuccess: (response) => {
      const { accessToken } = response;

      // Lưu token vào localStorage
      setAccessToken(accessToken);

      // Hiển thị thông báo thành công
      toast.success("Đăng nhập thành công!");

      // Chuyển hướng đến dashboard
      router.push("/");
    },
  });
};

export const useForgotPassword = () => {
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: IForgotPasswordRequest) => forgotPassword(axiosInstance, data),
  });
};

export const useVerifyOTP = () => {
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: IVerifyOTPRequest) => verifyOTP(axiosInstance, data),
  });
};

export const useResetPassword = () => {
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: IResetPasswordRequest) => resetPassword(axiosInstance, data),
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const { axiosInstance } = useAxios();
  const { removeAccessToken } = useSessionControl();

  return useMutation({
    mutationFn: () => logout(axiosInstance),
    onSuccess: () => {
      // Xóa toàn bộ cache
      queryClient.clear();

      // Xóa tokens khỏi localStorage
      removeAccessToken();

      // Hiển thị thông báo thành công
      toast.success("Đăng xuất thành công!");

      // Chuyển hướng đến trang đăng nhập
      router.push("/login");
    },
  });
};

export const useUpdateProfile = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: IUpdateProfileRequest) => updateProfile(axiosInstance, data),
    onSuccess: () => {
      // Cập nhật cache của user profile
      queryClient.invalidateQueries({ queryKey: ["user-profile"] });

      // Hiển thị thông báo thành công
      toast.success("Cập nhật thông tin thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi cập nhật thông tin");
    },
  });
};

export const useChangePassword = () => {
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: IChangePasswordRequest) => changePassword(axiosInstance, data),
    onSuccess: () => {
      // Hiển thị thông báo thành công
      toast.success("Đổi mật khẩu thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi đổi mật khẩu");
    },
  });
};
