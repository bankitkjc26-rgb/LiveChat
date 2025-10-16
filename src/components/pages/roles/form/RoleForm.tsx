"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { EPermission } from "@/lib/types/permission";
import { IRole } from "@/lib/types/role";
import { RolePermissionsSelector } from "./RolePermissionsSelector";

// Zod schema cho validation
const roleFormSchema = z.object({
  name: z.string().min(1, "Tên vai trò là bắt buộc").min(2, "Tên vai trò phải có ít nhất 2 ký tự"),
  permissions: z.array(z.nativeEnum(EPermission)).min(1, "Phải chọn ít nhất một quyền hạn"),
});

type RoleFormData = z.infer<typeof roleFormSchema>;

interface RoleFormProps {
  // Data
  initialRole?: IRole | null;

  // Actions
  onSubmit: (data: RoleFormData) => void;
  onCancel: () => void;

  // States
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const RoleForm = ({ initialRole, onSubmit, onCancel, isLoading = false, isEditMode = false }: RoleFormProps) => {
  // Tạo default values dựa trên initialRole
  const defaultValues = useMemo((): RoleFormData => {
    return initialRole
      ? {
          name: initialRole.name || "",
          permissions: initialRole.permissions.map((p) => p.permissionCode as EPermission),
        }
      : {
          name: "",
          permissions: [],
        };
  }, [initialRole]);

  const form = useForm<RoleFormData>({
    resolver: zodResolver(roleFormSchema),
    defaultValues,
  });

  // Reset form khi initialRole thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  const handleSubmit = (data: RoleFormData) => {
    onSubmit(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Tên vai trò <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập tên vai trò" className="h-10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="permissions"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Quyền hạn <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <RolePermissionsSelector
                  selectedPermissions={field.value}
                  onPermissionChange={(permissionId: EPermission, checked: boolean) => {
                    if (checked) {
                      field.onChange([...field.value, permissionId]);
                    } else {
                      field.onChange(field.value.filter((id) => id !== permissionId));
                    }
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex justify-end space-x-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel} className="h-10 px-6">
            {isEditMode ? "Hủy" : "Đóng"}
          </Button>
          <Button type="submit" disabled={!isDirty || isLoading} className="h-10 px-6">
            {isLoading ? "Đang xử lý..." : isEditMode ? "Cập nhật" : "Tạo"}
          </Button>
        </div>
      </form>
    </Form>
  );
};
