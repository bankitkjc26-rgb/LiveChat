import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getForms, IGetFormsParams } from "@/lib/apis/form/getForms.api";
import { getFormById } from "@/lib/apis/form/getFormById.api";
import { createForm, ICreateFormRequest } from "@/lib/apis/form/createForm.api";
import { updateForm, IUpdateFormRequest } from "@/lib/apis/form/updateForm.api";
import { deleteForm } from "@/lib/apis/form/deleteForm.api";

// Query hooks
export const useGetForms = (params: IGetFormsParams = {}) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["forms", params],
    queryFn: () => getForms(axiosInstance, params),
  });
};

export const useGetFormById = (id: string) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["form", id],
    queryFn: () => getFormById(axiosInstance, id),
    enabled: !!id, // Chỉ chạy khi có id
  });
};

// Mutation hooks
export const useCreateForm = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateFormRequest) => createForm(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms"] });
      toast.success("Tạo biểu mẫu thành công!");
    },
  });
};

export const useUpdateForm = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateFormRequest }) => updateForm(axiosInstance, id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["forms"] });
      queryClient.invalidateQueries({ queryKey: ["form", variables.id] });
      toast.success("Cập nhật biểu mẫu thành công!");
    },
  });
};

export const useDeleteForm = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (id: string) => deleteForm(axiosInstance, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["forms"] });
      toast.success("Xóa biểu mẫu thành công!");
    },
  });
};
