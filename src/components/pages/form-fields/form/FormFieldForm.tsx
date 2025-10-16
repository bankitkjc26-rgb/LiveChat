"use client";

import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IFormField, EInputType } from "@/lib/types/form-field";

// Zod schema cho validation
const formFieldFormSchema = z.object({
  fieldName: z.string().min(1, "Tên trường là bắt buộc").min(2, "Tên trường phải có ít nhất 2 ký tự"),
  label: z.string().min(1, "Nhãn là bắt buộc").min(2, "Nhãn phải có ít nhất 2 ký tự"),
  inputType: z.enum([
    EInputType.TEXT,
    EInputType.TEXTAREA,
    EInputType.EMAIL,
    EInputType.PHONE,
    EInputType.ATTACHMENT,
    EInputType.SELECT,
    EInputType.SINGLE_CHOICE,
    EInputType.MULTI_CHOICE,
    EInputType.RATING,
    EInputType.NONE,
  ]),
  required: z.boolean(),
  options: z.string().optional(),
  order: z.number().min(1, "Thứ tự phải lớn hơn 0"),
});

type FormFieldFormData = z.infer<typeof formFieldFormSchema>;

interface FormFieldFormProps {
  initialField?: IFormField | null;
  onSubmit: (data: {
    fieldName: string;
    label: string;
    inputType: EInputType;
    required: boolean;
    order: number;
    options?: string[];
  }) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

const getInputTypeLabel = (inputType: EInputType): string => {
  switch (inputType) {
    case EInputType.TEXT:
      return "Văn bản";
    case EInputType.TEXTAREA:
      return "Văn bản dài";
    case EInputType.EMAIL:
      return "Email";
    case EInputType.PHONE:
      return "Số điện thoại";
    case EInputType.SELECT:
      return "Chọn một";
    case EInputType.ATTACHMENT:
      return "Tệp tin";
    case EInputType.SINGLE_CHOICE:
      return "Chọn đơn";
    case EInputType.MULTI_CHOICE:
      return "Chọn nhiều";
    case EInputType.RATING:
      return "Đánh giá";
    case EInputType.NONE:
      return "Không có";
    default:
      return inputType;
  }
};

export const FormFieldForm = ({
  initialField,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditMode = false,
}: FormFieldFormProps) => {
  // Tạo default values dựa trên initialField
  const defaultValues = useMemo((): FormFieldFormData => {
    return initialField
      ? {
          fieldName: initialField.fieldName || "",
          label: initialField.label || "",
          inputType: initialField.inputType || EInputType.TEXT,
          required: initialField.required ?? false,
          options: initialField.options?.join("\n") || "",
          order: initialField.order || 1,
        }
      : {
          fieldName: "",
          label: "",
          inputType: EInputType.TEXT,
          required: false,
          options: "",
          order: 1,
        };
  }, [initialField]);

  const form = useForm<FormFieldFormData>({
    resolver: zodResolver(formFieldFormSchema),
    defaultValues,
  });

  // Reset form khi initialField thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;

  const handleSubmit = (data: FormFieldFormData) => {
    // Convert options string to array
    const processedData = {
      fieldName: data.fieldName,
      label: data.label,
      inputType: data.inputType,
      required: data.required,
      order: data.order,
      options: data.options ? data.options.split("\n").filter((opt) => opt.trim()) : [],
    };
    onSubmit(processedData);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex h-full max-h-[calc(100vh-200px)] flex-col">
        <div className="flex-1 space-y-6 overflow-y-auto px-2">
          <FormField
            control={form.control}
            name="order"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Thứ tự <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    placeholder="Nhập thứ tự"
                    className="h-10"
                    {...field}
                    onChange={(e) => field.onChange(parseInt(e.target.value) || 1)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fieldName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Tên trường <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Nhập tên trường" className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="label"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Nhãn hiển thị <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Input placeholder="Nhập nhãn hiển thị" className="h-10" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="inputType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Loại input <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-10 w-full">
                      <SelectValue placeholder="Chọn loại input">{getInputTypeLabel(field.value)}</SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      {Object.values(EInputType).map((inputType) => (
                        <SelectItem key={inputType} value={inputType}>
                          {getInputTypeLabel(inputType)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Chỉ hiển thị options khi inputType là SELECT, SINGLE_CHOICE hoặc MULTI_CHOICE */}
          {(form.watch("inputType") === EInputType.SELECT ||
            form.watch("inputType") === EInputType.SINGLE_CHOICE ||
            form.watch("inputType") === EInputType.MULTI_CHOICE) && (
            <FormField
              control={form.control}
              name="options"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Tùy chọn</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Nhập các tùy chọn, mỗi tùy chọn trên một dòng"
                      className="min-h-[80px] resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          <FormField
            control={form.control}
            name="required"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <FormLabel className="text-sm font-medium text-gray-700">Bắt buộc</FormLabel>
                  <div className="text-sm text-gray-500">Trường này có bắt buộc phải nhập hay không</div>
                </div>
                <FormControl>
                  <Switch checked={field.value} onCheckedChange={field.onChange} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="mt-4 flex justify-end space-x-3 border-t pt-4">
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
