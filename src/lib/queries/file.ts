import { uploadFiles } from "@/lib/apis/file/uploadFiles.api";
import { useMutation } from "@tanstack/react-query";
import { useAxios } from "@/components/providers/AxiosProvider";

export const useUploadFiles = () => {
  const { axiosInstance } = useAxios();

  return useMutation({
    mutationFn: (files: File[]) => uploadFiles(axiosInstance, files),
  });
};
