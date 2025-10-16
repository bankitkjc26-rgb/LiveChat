"use client";

import { useGetFormById } from "@/lib/queries/form";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface FormTitleProps {
  formId: string;
}

export const FormTitle = ({ formId }: FormTitleProps) => {
  const { data: form, isLoading, error } = useGetFormById(formId);
  const router = useRouter();

  const handleBack = () => {
    router.push("/dashboard/forms");
  };

  if (isLoading) {
    return (
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={handleBack} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="text-sm text-gray-500">Đang tải thông tin biểu mẫu...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !form) {
    return (
      <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="sm" onClick={handleBack} className="h-8 w-8 p-0">
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="text-sm text-red-500">Không tìm thấy biểu mẫu</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="h-8 w-8 p-0"
            title="Quay lại danh sách biểu mẫu"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-lg font-semibold text-gray-900">{form.name}</h2>
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  form.isActive ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"
                }`}
              >
                {form.isActive ? "Hoạt động" : "Tạm dừng"}
              </span>
            </div>
            <div className="mt-1 flex items-center space-x-4 text-sm text-gray-500">
              {form.description && <span>• {form.description}</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-xs text-gray-500">ID: {form._id.slice(-8)}</span>
        </div>
      </div>
    </div>
  );
};
