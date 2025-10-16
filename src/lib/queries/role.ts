import { getRoles, IGetRolesParams } from "@/lib/apis/role/getRoles.api";
import { createRole, ICreateRoleRequest } from "@/lib/apis/role/createRole.api";
import { updateRole, IUpdateRoleRequest } from "@/lib/apis/role/updateRole.api";
import { deleteRole } from "@/lib/apis/role/deleteRole.api";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";
import { toast } from "sonner";
import { IRole } from "@/lib/types/role";

// Query để lấy danh sách roles với phân trang bình thường
export const useGetRoles = (params: IGetRolesParams = {}) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["roles", params],
    queryFn: () => getRoles(axiosInstance, params),
  });
};

// Query để lấy một role cụ thể theo ID
export const useGetRoleById = (roleId?: string | null) => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["role", roleId],
    queryFn: () => {
      // Tạm thời sử dụng getRoles và filter, có thể tạo API riêng sau
      return getRoles(axiosInstance).then((data) => data.items.find((role) => role._id === roleId));
    },
    enabled: !!roleId,
  });
};

// Mutation để tạo role mới
export const useCreateRole = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateRoleRequest) => createRole(axiosInstance, data),
    onSuccess: () => {
      // Invalidate và refetch để đảm bảo data đồng bộ
      queryClient.invalidateQueries({ queryKey: ["roles"] });

      toast.success("Tạo role thành công!");
    },
  });
};

// Mutation để cập nhật role
export const useUpdateRole = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ roleId, data }: { roleId: string; data: IUpdateRoleRequest }) =>
      updateRole(axiosInstance, roleId, data),
    onSuccess: (updatedRole) => {
      // Cập nhật cache cho role cụ thể
      queryClient.setQueryData(["role", updatedRole._id], updatedRole);

      // Invalidate và refetch để đảm bảo data đồng bộ
      queryClient.invalidateQueries({ queryKey: ["roles"] });

      toast.success("Cập nhật role thành công!");
    },
  });
};

// Mutation để xóa role
export const useDeleteRole = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (roleId: string) => deleteRole(axiosInstance, roleId),
    onSuccess: (_, roleId) => {
      // Xóa role khỏi cache
      queryClient.removeQueries({ queryKey: ["role", roleId] });

      // Invalidate và refetch để đảm bảo data đồng bộ
      queryClient.invalidateQueries({ queryKey: ["roles"] });

      toast.success("Xóa role thành công!");
    },
  });
};

// Helper function để cập nhật role trong cache
export const useUpdateRoleInCache = () => {
  const queryClient = useQueryClient();

  const updateRoleInCache = (role: IRole, params?: IGetRolesParams) => {
    // Cập nhật role theo ID
    queryClient.setQueryData(["role", role._id], role);

    // Cập nhật role trong danh sách roles
    queryClient.setQueryData(["roles", params || {}], (oldData: any) => {
      if (!oldData) return oldData;

      return {
        ...oldData,
        items: oldData.items.map((item: IRole) => (item._id === role._id ? role : item)),
      };
    });
  };

  return updateRoleInCache;
};
