import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getUsers, IGetUsersParams } from "../apis/user/getUsers.api";
import { createUser, ICreateUserRequest } from "../apis/user/createUser.api";
import { updateUser, IUpdateUserRequest } from "../apis/user/updateUser.api";
import { deleteUser } from "../apis/user/deleteUser.api";
import { useAxios } from "../../components/providers/AxiosProvider";

// Hook để lấy danh sách users
export const useGetUsers = (params: IGetUsersParams = {}) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["users", params],
    queryFn: () => getUsers(axiosInstance, params),
  });
};

// Hook để tạo user mới
export const useCreateUser = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateUserRequest) => createUser(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Tạo người dùng thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi tạo người dùng");
    },
  });
};

// Hook để cập nhật user
export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateUserRequest }) => updateUser(axiosInstance, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Cập nhật người dùng thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi cập nhật người dùng");
    },
  });
};

// Hook để xóa user
export const useDeleteUser = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (id: string) => deleteUser(axiosInstance, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Xóa người dùng thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi xóa người dùng");
    },
  });
};
