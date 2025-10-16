"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { IAssignmentModeSetting, EAssignmentMode, EAlgorithmAutoMode } from "@/lib/types/assignment-mode-setting";

// Schema validation
const assignmentModeSchema = z.object({
  mode: z.nativeEnum(EAssignmentMode),
  algorithmAutoMode: z.nativeEnum(EAlgorithmAutoMode),
  maxConversationProcessingPerAgent: z.number().min(1).max(100),
  maxWaitingTimeForAgent: z.number().min(1).max(86400), // Tối đa 24 giờ (86400 giây)
});

type AssignmentModeFormData = z.infer<typeof assignmentModeSchema>;

interface AssignmentModeFormProps {
  initialData: IAssignmentModeSetting;
  onUpdate: (updates: Partial<IAssignmentModeSetting>) => void;
}

export const AssignmentModeForm = ({ initialData, onUpdate }: AssignmentModeFormProps) => {
  const [isAutoMode, setIsAutoMode] = useState(initialData.mode === EAssignmentMode.AUTO);

  const form = useForm<AssignmentModeFormData>({
    resolver: zodResolver(assignmentModeSchema),
    defaultValues: {
      mode: initialData.mode,
      algorithmAutoMode: initialData.algorithmAutoMode,
      maxConversationProcessingPerAgent: initialData.maxConversationProcessingPerAgent,
      maxWaitingTimeForAgent: initialData.maxWaitingTimeForAgent,
    },
  });

  const handleModeChange = (checked: boolean) => {
    setIsAutoMode(checked);
    const newMode = checked ? EAssignmentMode.AUTO : EAssignmentMode.MANUAL;
    form.setValue("mode", newMode);
    onUpdate({ mode: newMode });
  };

  const handleFieldChange = (field: keyof IAssignmentModeSetting, value: any) => {
    form.setValue(field as any, value);
    onUpdate({ [field]: value });
  };

  return (
    <Form {...form}>
      <div className="space-y-6">
        <Card>
          <CardContent className="space-y-6 pt-5">
            {/* Chế độ phân công */}
            <FormField
              control={form.control}
              name="mode"
              render={() => (
                <FormItem>
                  <FormLabel className="text-base font-medium text-gray-900">Chế độ phân công</FormLabel>
                  <FormDescription className="text-gray-600">
                    Chọn cách thức phân công cuộc trò chuyện cho các agent
                  </FormDescription>
                  <FormControl>
                    <div className="flex gap-2 rounded-lg bg-gray-100 p-1">
                      <Button
                        type="button"
                        variant={!isAutoMode ? "default" : "ghost"}
                        onClick={() => handleModeChange(false)}
                        className="flex-1"
                      >
                        Thủ công
                      </Button>
                      <Button
                        type="button"
                        variant={isAutoMode ? "default" : "ghost"}
                        onClick={() => handleModeChange(true)}
                        className="flex-1"
                      >
                        Tự động
                      </Button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Thuật toán phân công tự động */}
            {isAutoMode && (
              <FormField
                control={form.control}
                name="algorithmAutoMode"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-base font-medium text-gray-900">Thuật toán phân công</FormLabel>
                    <Select
                      onValueChange={(value) => {
                        field.onChange(value);
                        handleFieldChange("algorithmAutoMode", value);
                      }}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Chọn thuật toán phân công" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={EAlgorithmAutoMode.ROUND_ROBIN}>Round Robin - Phân công tuần tự</SelectItem>
                        <SelectItem value={EAlgorithmAutoMode.LEAST_BUSY}>
                          Least Busy - Phân công cho agent ít bận nhất
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription className="text-gray-600">
                      {field.value === EAlgorithmAutoMode.ROUND_ROBIN
                        ? "Phân công cuộc trò chuyện theo thứ tự tuần tự cho các agent"
                        : "Phân công cuộc trò chuyện cho agent đang xử lý ít cuộc trò chuyện nhất"}
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            {/* Số cuộc trò chuyện tối đa mỗi agent */}
            <FormField
              control={form.control}
              name="maxConversationProcessingPerAgent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium text-gray-900">
                    Số cuộc trò chuyện tối đa mỗi agent
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      max="100"
                      {...field}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1;
                        field.onChange(value);
                        handleFieldChange("maxConversationProcessingPerAgent", value);
                      }}
                    />
                  </FormControl>
                  <FormDescription className="text-gray-600">
                    Số lượng cuộc trò chuyện tối đa mà một agent có thể xử lý đồng thời (1-100)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Thời gian chờ tối đa cho agent */}
            <FormField
              control={form.control}
              name="maxWaitingTimeForAgent"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-base font-medium text-gray-900">
                    Thời gian chờ nhân sự phản hồi (giây)
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min="1"
                      max="86400"
                      {...field}
                      onChange={(e) => {
                        const value = parseInt(e.target.value) || 1;
                        field.onChange(value);
                        handleFieldChange("maxWaitingTimeForAgent", value);
                      }}
                    />
                  </FormControl>
                  <FormDescription className="text-gray-600">
                    Thời gian tối đa (tính bằng giây) mà một cuộc trò chuyện phải chờ để được phân công cho agent
                    (1-86400 giây = 24 giờ)
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
      </div>
    </Form>
  );
};
