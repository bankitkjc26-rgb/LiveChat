import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getFormFields, IGetFormFieldsParams } from "@/lib/apis/form-field/getFormFields.api";
import { createFormField, ICreateFormFieldRequest } from "@/lib/apis/form-field/createFormField.api";
import { updateFormField, IUpdateFormFieldRequest } from "@/lib/apis/form-field/updateFormField.api";
import { deleteFormField } from "@/lib/apis/form-field/deleteFormField.api";

// Query hooks
export const useGetFormFields = (params: IGetFormFieldsParams) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["form-fields", params.formId, params],
    queryFn: () => getFormFields(axiosInstance, params),
  });
};

// Mutation hooks
export const useCreateFormField = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateFormFieldRequest) => createFormField(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["form-fields"] });
      toast.success("Tạo trường biểu mẫu thành công!");
    },
  });
};

export const useUpdateFormField = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ fieldId, data }: { fieldId: string; data: IUpdateFormFieldRequest }) =>
      updateFormField(axiosInstance, fieldId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["form-fields"] });
      toast.success("Cập nhật trường biểu mẫu thành công!");
    },
  });
};

export const useDeleteFormField = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ fieldId }: { fieldId: string }) => deleteFormField(axiosInstance, fieldId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["form-fields"] });
      toast.success("Xóa trường biểu mẫu thành công!");
    },
  });
};
