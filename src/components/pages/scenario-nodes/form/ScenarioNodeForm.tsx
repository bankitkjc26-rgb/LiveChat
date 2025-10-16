"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import { NextNodeSelector } from "./NextNodeSelector";
import { FormSelector } from "@/components/shared/FormSelector";
import { Plus, Trash2 } from "lucide-react";

// Zod schema cho validation
const scenarioNodeFormSchema = z.object({
  order: z.number().min(1, "Thứ tự phải lớn hơn 0"),
  nodeType: z.enum([EScenarioNodeType.MESSAGE, EScenarioNodeType.SELECT, EScenarioNodeType.FORM]),
  message: z.string().optional(),
  formId: z.string().optional(),
  options: z
    .array(
      z.object({
        label: z.string().min(1, "Nhãn là bắt buộc"),
        nextNodeId: z.string().nullable(),
      }),
    )
    .optional(),
  nextNodeId: z.string().nullable().optional(),
});

type ScenarioNodeFormData = z.infer<typeof scenarioNodeFormSchema>;

interface ScenarioNodeFormProps {
  scenarioId: string;
  initialScenarioNode?: IScenarioNode | null;
  onSubmit: (data: ScenarioNodeFormData) => void;
  onCancel: () => void;
  isLoading?: boolean;
  isEditMode?: boolean;
}

export const ScenarioNodeForm = ({
  scenarioId,
  initialScenarioNode,
  onSubmit,
  onCancel,
  isLoading = false,
  isEditMode = false,
}: ScenarioNodeFormProps) => {
  const [optionInput, setOptionInput] = useState("");

  // Tạo default values dựa trên initialScenarioNode
  const defaultValues = useMemo((): ScenarioNodeFormData => {
    return initialScenarioNode
      ? {
          order: initialScenarioNode.order || 1,
          nodeType: initialScenarioNode.nodeType,
          message: initialScenarioNode.message || "",
          formId: initialScenarioNode.formId || "",
          options: initialScenarioNode.options || [],
          nextNodeId: initialScenarioNode.nextNodeId || null,
        }
      : {
          order: 1,
          nodeType: EScenarioNodeType.MESSAGE,
          message: "",
          formId: "",
          options: [],
          nextNodeId: null,
        };
  }, [initialScenarioNode]);

  const form = useForm<ScenarioNodeFormData>({
    resolver: zodResolver(scenarioNodeFormSchema),
    defaultValues,
  });

  // Reset form khi initialScenarioNode thay đổi
  useEffect(() => {
    form.reset(defaultValues);
  }, [defaultValues, form]);

  // Sử dụng formState.isDirty để kiểm tra form có thay đổi không
  const { isDirty } = form.formState;
  const currentOptions = form.watch("options") || [];
  const selectedNodeType = form.watch("nodeType");

  const handleSubmit = (data: ScenarioNodeFormData) => {
    onSubmit(data);
  };

  const addOption = () => {
    if (optionInput.trim()) {
      const newOptions = [...currentOptions, { label: optionInput.trim(), nextNodeId: null }];
      form.setValue("options", newOptions, { shouldDirty: true });
      setOptionInput("");
    }
  };

  const removeOption = (indexToRemove: number) => {
    const newOptions = currentOptions.filter((_, index) => index !== indexToRemove);
    form.setValue("options", newOptions, { shouldDirty: true });
  };

  const updateOptionLabel = (index: number, label: string) => {
    const newOptions = [...currentOptions];
    newOptions[index] = { ...newOptions[index], label };
    form.setValue("options", newOptions, { shouldDirty: true });
  };

  const updateOptionNextNode = (index: number, nextNodeId: string | null) => {
    const newOptions = [...currentOptions];
    newOptions[index] = { ...newOptions[index], nextNodeId };
    form.setValue("options", newOptions, { shouldDirty: true });
  };

  const handleOptionInputKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addOption();
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="flex h-full max-h-[80vh] flex-col">
        <div className="flex-1 space-y-6 overflow-y-auto py-5">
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
                    inputMode="numeric"
                    placeholder="Nhập thứ tự bước"
                    className="h-10"
                    {...field}
                    value={field.value || ""}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="nodeType"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Loại bước <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="h-10">
                      <SelectValue placeholder="Chọn loại bước" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value={EScenarioNodeType.MESSAGE}>Tin nhắn</SelectItem>
                      <SelectItem value={EScenarioNodeType.SELECT}>Lựa chọn</SelectItem>
                      <SelectItem value={EScenarioNodeType.FORM}>Biểu mẫu</SelectItem>
                    </SelectContent>
                  </Select>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-gray-700">
                  Nội dung tin nhắn <span className="text-red-500">*</span>
                </FormLabel>
                <FormControl>
                  <Textarea placeholder="Nhập nội dung tin nhắn" className="min-h-[100px]" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Form selector - chỉ hiển thị cho FORM */}
          {selectedNodeType === EScenarioNodeType.FORM && (
            <FormField
              control={form.control}
              name="formId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Chọn biểu mẫu <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <FormSelector
                      value={field.value || ""}
                      onChange={field.onChange}
                      placeholder="Chọn biểu mẫu"
                      className="h-10"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}

          {selectedNodeType === EScenarioNodeType.SELECT && (
            <FormField
              control={form.control}
              name="options"
              render={() => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Các lựa chọn <span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      <div className="flex space-x-2">
                        <Input
                          placeholder="Nhập nhãn lựa chọn và nhấn Enter"
                          value={optionInput}
                          onChange={(e) => setOptionInput(e.target.value)}
                          onKeyPress={handleOptionInputKeyPress}
                          className="h-10"
                        />
                        <Button type="button" onClick={addOption} variant="outline" className="h-10">
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>

                      {currentOptions.length > 0 && (
                        <div className="space-y-3">
                          <div className="text-sm font-medium text-gray-700">Danh sách lựa chọn:</div>
                          {currentOptions.map((option, index) => (
                            <div
                              key={index}
                              className="flex items-center space-x-2 rounded-lg border border-gray-200 p-3"
                            >
                              <div className="flex-1">
                                <Input
                                  value={option.label}
                                  onChange={(e) => updateOptionLabel(index, e.target.value)}
                                  placeholder="Nhãn lựa chọn"
                                  className="h-8"
                                />
                              </div>
                              <div className="w-48">
                                <NextNodeSelector
                                  scenarioId={scenarioId}
                                  value={option.nextNodeId}
                                  onChange={(val) => updateOptionNextNode(index, val)}
                                  excludeNodeId={isEditMode ? initialScenarioNode?._id : undefined}
                                  placeholder="Bước tiếp theo"
                                  className="h-10"
                                />
                              </div>
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => removeOption(index)}
                                className="h-8 w-8 p-0 text-red-600 hover:bg-red-50 hover:text-red-700"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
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
          )}

          {/* Next Node ID - chỉ hiển thị cho MESSAGE và FORM */}
          {(selectedNodeType === EScenarioNodeType.MESSAGE || selectedNodeType === EScenarioNodeType.FORM) && (
            <FormField
              control={form.control}
              name="nextNodeId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">Bước tiếp theo</FormLabel>
                  <FormControl>
                    <NextNodeSelector
                      scenarioId={scenarioId}
                      value={field.value || null}
                      onChange={field.onChange}
                      excludeNodeId={isEditMode ? initialScenarioNode?._id : undefined}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
        </div>

        <div className="flex justify-end space-x-3 border-t border-gray-200 bg-white py-2">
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
