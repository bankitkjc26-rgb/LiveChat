"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useUpdateProfile } from "@/lib/queries/auth";
import { useUploadFiles } from "@/lib/queries/file";
import { Loader2 } from "lucide-react";
import { AvatarUpload } from "./AvatarUpload";
import { toast } from "sonner";
import { useUserCurrent } from "@/components/providers/UserCurrentProvider";

// Zod schema cho validation
const profileFormSchema = z.object({
  fullName: z.string().min(1, "Họ và tên là bắt buộc").min(2, "Họ và tên phải có ít nhất 2 ký tự"),
  username: z.string().min(1, "Tên đăng nhập là bắt buộc").min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  email: z.string().min(1, "Email là bắt buộc").email("Email không hợp lệ"),
  avatarUrl: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileFormSchema>;

export const ProfileForm = () => {
  const { user } = useUserCurrent();
  const updateProfileMutation = useUpdateProfile();
  const uploadFilesMutation = useUploadFiles();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  // Tạo default values dựa trên profile hiện tại
  const defaultValues = useMemo((): ProfileFormData => {
    return {
      fullName: user.fullName || "",
      username: user.username || "",
      email: user.email || "",
      avatarUrl: user.avatarUrl || "",
    };
  }, [user]);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
  });

  // Reset form khi profile thay đổi
  useEffect(() => {
    form.reset(defaultValues);
    setSelectedFile(null); // Reset selected file
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  // Form được coi là dirty nếu có thay đổi hoặc có file được chọn
  const isFormDirty = isDirty || selectedFile;

  const handleSubmit = async (data: ProfileFormData) => {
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

      // Cập nhật profile với avatar URL mới
      updateProfileMutation.mutate(
        {
          ...data,
          avatarUrl,
        },
        {
          onSuccess: () => {
            // Reset selected file sau khi cập nhật thành công
            setSelectedFile(null);
          },
        },
      );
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
        <AvatarUpload
          currentAvatarUrl={user.avatarUrl}
          fullName={user.fullName}
          onFileSelect={handleFileSelect}
          selectedFile={selectedFile}
          disabled={updateProfileMutation.isPending || uploadFilesMutation.isPending}
        />

        <div className="space-y-4">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-sm font-medium text-gray-700">
                  Họ và tên <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Nhập họ và tên" className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1">
                <FormLabel className="text-sm font-medium text-gray-700">
                  Email <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Nhập địa chỉ email" className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="flex justify-end space-x-3 pt-4">
          <Button
            type="submit"
            disabled={!isFormDirty || updateProfileMutation.isPending || uploadFilesMutation.isPending}
            className="min-w-[120px]"
          >
            {updateProfileMutation.isPending || uploadFilesMutation.isPending ? (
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
