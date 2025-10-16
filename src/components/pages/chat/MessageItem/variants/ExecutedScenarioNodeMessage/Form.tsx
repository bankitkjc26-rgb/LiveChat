import { Check } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { IFormValue } from "@/lib/types/form-value";
import { EInputType } from "@/lib/types/form-field";
import ImagesMessage from "../ImagesMessage";
import FilesMessage from "../FilesMessage";

interface Props {
  values: IFormValue[];
  variant: "own" | "other";
}

export default function Form({ values, variant }: Props) {
  const renderFieldValue = (formValue: IFormValue) => {
    switch (formValue.inputType) {
      case EInputType.ATTACHMENT: {
        const { images, files } = formValue.value;
        const isEmpty = !images.length && !files.length;
        if (isEmpty) {
          return <span className="text-gray-400 italic">Chưa điền</span>;
        }

        return (
          <div className="space-y-2">
            {/* Hiển thị ảnh */}
            {images && images.length > 0 && <ImagesMessage files={formValue.value.images} variant={variant} />}

            {/* Hiển thị file */}
            {files && files.length > 0 && <FilesMessage files={formValue.value.files} variant={variant} />}
          </div>
        );
      }

      case EInputType.TEXT:
      case EInputType.EMAIL:
      case EInputType.PHONE:
      case EInputType.TEXTAREA: {
        if (!formValue.value || formValue.value === "") {
          return <span className="text-gray-400 italic">Chưa điền</span>;
        }
        return <span className="font-medium text-gray-900">{formValue.value}</span>;
      }

      case EInputType.SELECT:
      case EInputType.SINGLE_CHOICE: {
        if (!formValue.value || formValue.value === "") {
          return <span className="text-gray-400 italic">Chưa chọn</span>;
        }
        return <span className="font-medium text-gray-900">{formValue.value}</span>;
      }

      case EInputType.MULTI_CHOICE: {
        if (!formValue.value || formValue.value === "") {
          return <span className="text-gray-400 italic">Chưa chọn</span>;
        }
        const displayValue = Array.isArray(formValue.value) ? formValue.value.join(", ") : formValue.value;
        return <span className="font-medium text-gray-900">{displayValue}</span>;
      }

      case EInputType.RATING: {
        if (!formValue.value || formValue.value === 0) {
          return <span className="text-gray-400 italic">Chưa đánh giá</span>;
        }
        return (
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-900">{formValue.value}/5</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`text-lg ${star <= formValue.value ? "text-yellow-400" : "text-gray-300"}`}>
                  ★
                </span>
              ))}
            </div>
          </div>
        );
      }

      default: {
        const value = formValue.value as unknown as string | number;
        if (!value || value === "") {
          return <span className="text-gray-400 italic">Chưa có thông tin</span>;
        }
        return <span className="font-medium text-gray-900">{String(value)}</span>;
      }
    }
  };

  return (
    <div className="w-full space-y-3 @[640px]:w-[300px] @[768px]:w-[400px] @[1024px]:w-[500px]">
      <div className="flex items-center gap-2 text-sm font-medium text-neutral-700">
        <Check className="h-4 w-4 text-green-600" />
        <span>Đã điền thông tin:</span>
      </div>
      <Separator />
      <div className="space-y-2">
        {values.map((formValue, index) => (
          <div key={index + formValue.fieldName} className="space-y-2 rounded-lg border border-gray-200 bg-gray-50 p-3">
            <div className="text-sm font-semibold tracking-wide text-gray-700">{formValue.label}</div>
            <div className="text-basic">{renderFieldValue(formValue)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
