import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAxios } from "@/components/providers/AxiosProvider";
import { getDomains, IGetDomainsParams } from "@/lib/apis/domain/getDomains.api";
import { createDomain, ICreateDomainRequest } from "@/lib/apis/domain/createDomain.api";
import { updateDomain, IUpdateDomainRequest } from "@/lib/apis/domain/updateDomain.api";
import { deleteDomain } from "@/lib/apis/domain/deleteDomain.api";

// Query hooks
export const useGetDomains = (params: IGetDomainsParams = {}) => {
  const { axiosInstance } = useAxios();
  return useQuery({
    queryKey: ["domains", params],
    queryFn: () => getDomains(axiosInstance, params),
  });
};

// Mutation hooks
export const useCreateDomain = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (data: ICreateDomainRequest) => createDomain(axiosInstance, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["domains"] });
      toast.success("Tạo domain thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi tạo domain");
    },
  });
};

export const useUpdateDomain = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: IUpdateDomainRequest }) => updateDomain(axiosInstance, id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["domains"] });
      toast.success("Cập nhật domain thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi cập nhật domain");
    },
  });
};

export const useDeleteDomain = () => {
  const queryClient = useQueryClient();
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (id: string) => deleteDomain(axiosInstance, id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["domains"] });
      toast.success("Xóa domain thành công!");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Có lỗi xảy ra khi xóa domain");
    },
  });
};
