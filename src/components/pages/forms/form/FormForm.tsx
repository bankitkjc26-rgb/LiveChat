"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IForm } from "@/lib/types/form";

// Zod schema cho validation
const formFormSchema = z.object({
  name: z.string().min(1, "Tên biểu mẫu là bắt buộc").min(2, "Tên biểu mẫu phải có ít nhất 2 ký tự"),
  description: z.string().optional(),
  isActive: z.boolean(),
});

type FormFormData = z.infer<typeof formFormSchema>;

interface FormFormProps {
  initialForm?: IForm | null;
  onSubmit: (data: FormFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const FormForm = ({ initialForm, onSubmit, onCancel, isLoading = false, isEditMode = false }: FormFormProps) => {
  // Tạo default values dựa trên initialForm
  const defaultValues = useMemo((): FormFormData => {
    return initialForm
      ? {
          name: initialForm.name || "",
          description: initialForm.description || "",
          isActive: initialForm.isActive ?? true,
        }
      : {
          name: "",
          description: "",
          isActive: true,
        };
  }, [initialForm]);

  const form = useForm<FormFormData>({
    resolver: zodResolver(formFormSchema),
    defaultValues,
  });

  // Reset form khi initialForm thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  const handleSubmit = (data: FormFormData) => {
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
                Tên biểu mẫu <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập tên biểu mẫu" className="h-10" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Mô tả</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Nhập mô tả biểu mẫu (tùy chọn)"
                  className="min-h-[80px] resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="isActive"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <FormLabel className="text-sm font-medium text-gray-700">Trạng thái hoạt động</FormLabel>
                <div className="text-sm text-gray-500">Biểu mẫu sẽ được kích hoạt và có thể sử dụng</div>
              </div>
              <FormControl>
                <Switch checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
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
