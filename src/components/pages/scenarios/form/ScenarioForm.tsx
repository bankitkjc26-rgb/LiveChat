"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IScenario } from "@/lib/types/scenario";

// Zod schema cho validation
const scenarioFormSchema = z.object({
  code: z.string().min(1, "Mã kịch bản là bắt buộc").min(2, "Mã kịch bản phải có ít nhất 2 ký tự"),
  name: z.string().min(1, "Tên kịch bản là bắt buộc").min(2, "Tên kịch bản phải có ít nhất 2 ký tự"),
  description: z.string().optional(),
  tags: z.array(z.string()).optional(),
  isActive: z.boolean(),
});

type ScenarioFormData = z.infer<typeof scenarioFormSchema>;

interface ScenarioFormProps {
  initialScenario?: IScenario | null;
  onSubmit: (data: ScenarioFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const ScenarioForm = ({
  initialScenario,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditMode = false,
}: ScenarioFormProps) => {
  const [tagInput, setTagInput] = useState("");

  // Tạo default values dựa trên initialScenario
  const defaultValues = useMemo((): ScenarioFormData => {
    return initialScenario
      ? {
          code: initialScenario.code || "",
          name: initialScenario.name || "",
          description: initialScenario.description || "",
          tags: initialScenario.tags || [],
          isActive: initialScenario.isActive ?? true,
        }
      : {
          code: "",
          name: "",
          description: "",
          tags: [],
          isActive: true,
        };
  }, [initialScenario]);

  const form = useForm<ScenarioFormData>({
    resolver: zodResolver(scenarioFormSchema),
    defaultValues,
  });

  // Reset form khi initialScenario thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;
  const currentTags = form.watch("tags") || [];

  const handleSubmit = (data: ScenarioFormData) => {
    onSubmit(data);
  };

  const addTag = () => {
    if (tagInput.trim() && !currentTags.includes(tagInput.trim())) {
      const newTags = [...currentTags, tagInput.trim()];
      form.setValue("tags", newTags, { shouldDirty: true });
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = currentTags.filter((tag) => tag !== tagToRemove);
    form.setValue("tags", newTags, { shouldDirty: true });
  };

  const handleTagInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addTag();
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="code"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Mã kịch bản <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập mã kịch bản" className="h-10 font-mono" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">
                Tên kịch bản <span className="text-red-500">*</span>
              </FormLabel>
              <FormControl>
                <Input placeholder="Nhập tên kịch bản" className="h-10" {...field} />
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
                <Textarea placeholder="Nhập mô tả kịch bản" className="min-h-[100px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="tags"
          render={() => (
            <FormItem>
              <FormLabel className="text-sm font-medium text-gray-700">Tags</FormLabel>
              <FormControl>
                <div className="space-y-2">
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Nhập tag và nhấn Enter"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={handleTagInputKeyPress}
                      className="h-10"
                    />
                    <Button type="button" onClick={addTag} variant="outline" className="h-10">
                      Thêm
                    </Button>
                  </div>
                  {currentTags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {currentTags.map((tag, index) => (
                        <div
                          key={index}
                          className="flex items-center space-x-1 rounded bg-blue-100 px-2 py-1 text-sm text-blue-800"
                        >
                          <span>{tag}</span>
                          <button
                            type="button"
                            onClick={() => removeTag(tag)}
                            className="text-blue-600 hover:text-blue-800"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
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
                <div className="text-sm text-gray-500">Kịch bản sẽ được hiển thị và sử dụng khi được kích hoạt</div>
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
