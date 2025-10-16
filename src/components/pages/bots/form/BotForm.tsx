"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IBot, IUpdateBotRequest } from "@/lib/types/bot";
import { useUploadFiles } from "@/lib/queries/file";
import { Loader2 } from "lucide-react";
import { BotAvatarUpload } from "./BotAvatarUpload";
import { toast } from "sonner";

// Zod schema cho validation
const botFormSchema = z.object({
  fullName: z.string().min(1, "Tên bot là bắt buộc").min(2, "Tên bot phải có ít nhất 2 ký tự"),
  avatarUrl: z.string().optional(),
});

type BotFormData = z.infer<typeof botFormSchema>;

interface BotFormProps {
  initialBot?: IBot | null;
  onSubmit: (data: IUpdateBotRequest) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const BotForm = ({ initialBot, onSubmit, onCancel, isLoading = false, isEditMode = false }: BotFormProps) => {
  // Suppress unused parameter warning
  void isEditMode;

  const uploadFilesMutation = useUploadFiles();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Tạo default values dựa trên initialBot
  const defaultValues = useMemo((): BotFormData => {
    return initialBot
      ? {
          fullName: initialBot.fullName || "",
          avatarUrl: initialBot.avatarUrl || "",
        }
      : {
          fullName: "",
          avatarUrl: "",
        };
  }, [initialBot]);

  const form = useForm<BotFormData>({
    resolver: zodResolver(botFormSchema),
    defaultValues,
  });

  // Reset form khi initialBot thay đổi
  useEffect(() => {
    form.reset(defaultValues);
    setSelectedFile(null); // Reset selected file
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  // Form được coi là dirty nếu có thay đổi hoặc có file được chọn
  const isFormDirty = isDirty || selectedFile;

  const handleSubmit = async (data: BotFormData) => {
    try {
      let avatarUrl = data.avatarUrl;

      // Upload file nếu có file được chọn
      if (selectedFile) {
        const uploadedFiles = await uploadFilesMutation.mutateAsync([selectedFile]);
        avatarUrl = uploadedFiles[0]?.url;

        if (!avatarUrl) {
          toast.error("Có lỗi xảy ra khi upload avatar");
          return;
        }
      }

      // Submit form với avatar URL mới
      onSubmit({
        ...data,
        avatarUrl,
      });
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Có lỗi xảy ra khi upload avatar");
    }
  };

  const handleFileSelect = (file: File | null) => {
    setSelectedFile(file);
    // Mark form as dirty when file is selected
    if (file) {
      form.setValue("avatarUrl", "", { shouldDirty: true });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Avatar Upload */}
        <BotAvatarUpload
          currentAvatarUrl={initialBot?.avatarUrl}
          fullName={initialBot?.fullName}
          onFileSelect={handleFileSelect}
          selectedFile={selectedFile}
          disabled={isLoading || uploadFilesMutation.isPending}
        />

        <div className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-sm font-medium text-gray-700">
                  Tên bot <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Nhập tên bot" className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel} className="h-10 px-6">
            Hủy
          </Button>
          <Button
            type="submit"
            disabled={!isFormDirty || isLoading || uploadFilesMutation.isPending}
            className="min-w-[120px]"
          >
            {isLoading || uploadFilesMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                {uploadFilesMutation.isPending ? "Đang upload..." : "Đang cập nhật..."}
              </>
            ) : (
              "Cập nhật"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};
