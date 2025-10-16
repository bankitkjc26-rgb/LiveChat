import { AxiosInstance } from "axios";
import { IApiResponse } from "@/lib/types/api-response";
import { BASE_API_UPLOAD_URL, IS_MOCK_DATA } from "@/lib/constants/config";
import { IFile } from "@/lib/types/file";

export const uploadFiles = async (axiosInstance: AxiosInstance, files: File[]) => {
  if (IS_MOCK_DATA) {
    return getMockUploadFiles(files);
  }

  const formData = new FormData();
  files.forEach((file) => {
    formData.append("files", file);
  });
  const response: IApiResponse<IFile[]> = await axiosInstance.post("/files", formData, {
    baseURL: BASE_API_UPLOAD_URL,
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

// Helper function để format file size
const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
};

// Mock function
const getMockUploadFiles = async (files: File[]): Promise<IFile[]> => {
  try {
    // Kiểm tra dữ liệu đầu vào
    if (!files || files.length === 0) {
      throw new Error("No files provided");
    }

    // Validate file types và sizes
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
      "application/pdf",
      "text/plain",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const uploadedFiles: IFile[] = [];

    for (const file of files) {
      // Kiểm tra file size
      if (file.size > maxSize) {
        throw new Error(`File ${file.name} is too large. Maximum size is 10MB`);
      }

      // Kiểm tra file type
      if (!allowedTypes.includes(file.type)) {
        throw new Error(`File type ${file.type} is not allowed`);
      }

      // Tạo mock file object
      const mockFile: IFile = {
        _id: "file-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9),
        originalname: file.name,
        filename: file.name,
        mimetype: file.type,
        size: file.size,
        sizeDisplay: formatFileSize(file.size),
        url: `https://mock-cdn.example.com/files/${file.name}`,
        storage: "mock-storage",
        metadata: null,
      };

      uploadedFiles.push(mockFile);
    }

    return uploadedFiles;
  } catch (error) {
    console.error("Error uploading mock files:", error);
    throw new Error("Failed to upload files");
  }
};
