"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCreateConversationForVisitor } from "@/lib/queries/conversation";
import { useRouter } from "next/navigation";
import { useGetWelcomeSetting } from "@/lib/queries/welcome-setting";
import MarkdownRenderer from "@/components/shared/MarkdownRenderer";

// Zod schema cho validation
const visitorSchema = z.object({
  username: z.string().min(1, "Tên tài khoản không được để trống").max(50, "Tên tài khoản không được quá 50 ký tự"),
});

type WidgetFormData = z.infer<typeof visitorSchema>;

export const WidgetForm = () => {
  const { data: welcomeSetting } = useGetWelcomeSetting();
  const createConversationForVisitor = useCreateConversationForVisitor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WidgetFormData>({
    resolver: zodResolver(visitorSchema),
  });

  const onFormSubmit = async (data: WidgetFormData) => {
    setIsSubmitting(true);
    try {
      // Gọi API tạo conversation cho visitor
      await createConversationForVisitor.mutateAsync({
        username: data.username,
      });
      router.push("/widget/chat");
    } catch (error) {
      console.error("Error creating visitor conversation:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!welcomeSetting) return null;

  return (
    <div className="h-full w-full overflow-x-hidden overflow-y-auto bg-white p-4">
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Message Top */}
        {welcomeSetting.messageTop && <MarkdownRenderer content={welcomeSetting.messageTop} />}

        {/* Username */}
        <div className="space-y-2">
          <Label htmlFor="username">Tên tài khoản *</Label>
          <Input {...register("username")} type="text" id="username" placeholder="Nhập tên tài khoản" />
          {errors.username && <p className="text-sm text-red-600">{errors.username.message}</p>}
        </div>

        {/* Message Bottom */}
        {welcomeSetting.messageBottom && <MarkdownRenderer content={welcomeSetting.messageBottom} />}

        {/* Submit Button */}
        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting ? "Đang xử lý..." : "Bắt đầu chat"}
        </Button>
      </form>
    </div>
  );
};
