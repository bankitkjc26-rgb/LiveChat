"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IUser } from "@/lib/types/user";
import { UserRoleSelector } from "./UserRoleSelector";

// Zod schema cho validation
const userFormSchema = z.object({
  fullName: z.string().min(1, "Họ và tên là bắt buộc").min(2, "Họ và tên phải có ít nhất 2 ký tự"),
  username: z.string().min(1, "Tên đăng nhập là bắt buộc").min(3, "Tên đăng nhập phải có ít nhất 3 ký tự"),
  email: z.string().min(1, "Email là bắt buộc").email("Email không hợp lệ"),
  password: z.string().optional(),
  roleId: z.string().min(1, "Vai trò là bắt buộc"),
});

// Schema cho tạo mới (password bắt buộc)
const createUserSchema = userFormSchema.extend({
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
});

// Schema cho chỉnh sửa (password tùy chọn)
const editUserSchema = userFormSchema.extend({
  password: z.string().min(6, "Mật khẩu phải có ít nhất 6 ký tự").optional().or(z.literal("")),
});

type UserFormData = z.infer<typeof userFormSchema>;

interface UserFormProps {
  // Data
  initialUser?: IUser | null;
  // Actions
  onSubmit: (data: UserFormData) => void;
  onCancel: () => void;
  // States
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const UserForm = ({ initialUser, onSubmit, onCancel, isLoading = false, isEditMode = false }: UserFormProps) => {
  // Chọn schema phù hợp dựa trên mode
  const schema = isEditMode ? editUserSchema : createUserSchema;

  // Tạo default values dựa trên initialUser
  const defaultValues = useMemo((): UserFormData => {
    return initialUser
      ? {
          fullName: initialUser.fullName || "",
          username: initialUser.username || "",
          email: initialUser.email || "",
          password: "", // Không hiển thị password cũ
          roleId: initialUser.role?._id || "",
        }
      : {
          fullName: "",
          username: "",
          email: "",
          password: "",
          roleId: "",
        };
  }, [initialUser]);

  const form = useForm<UserFormData>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  // Reset form khi initialUser thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  const handleSubmit = (data: UserFormData) => {
    onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="fullName"
          render={({ field }) => (
            <FormItem>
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
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Tên đăng nhập <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập tên đăng nhập" className="h-10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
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

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Mật khẩu {!isEditMode && <span className="text-red-500">*</span>}
                {isEditMode && <span className="ml-1 text-xs text-gray-500">(Để trống nếu không thay đổi)</span>}
              </FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder={isEditMode ? "Nhập mật khẩu mới (tùy chọn)" : "Nhập mật khẩu"}
                  className="h-10"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="roleId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Vai trò <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <UserRoleSelector selectedRoleId={field.value} onRoleChange={field.onChange} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel} className="h-10 cursor-pointer px-6">
            {isEditMode ? "Hủy" : "Đóng"}
          </Button>

          <Button type="submit" disabled={!isDirty || isLoading} className="h-10 cursor-pointer px-6">
            {isLoading ? "Đang xử lý..." : isEditMode ? "Cập nhật" : "Tạo"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
