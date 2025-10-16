import { getPermissions } from "@/lib/apis/permission/getPermissions.api";
import { useQuery } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";

// Query để lấy danh sách tất cả permissions
export const useGetPermissions = () => {
  const { axiosInstance } = useAxios();

  return useQuery({
    queryKey: ["permissions"],
    queryFn: () => getPermissions(axiosInstance),
  });
};
