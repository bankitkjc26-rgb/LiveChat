"use client";

import { Row } from "@tanstack/react-table";
import { Badge } from "@/components/ui/badge";
import { IFormField, EInputType } from "@/lib/types/form-field";

interface InputTypeColumnProps {
  row: Row<IFormField>;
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

const getInputTypeColor = (inputType: EInputType): string => {
  switch (inputType) {
    case EInputType.TEXT:
      return "bg-blue-50 text-blue-700 border-blue-200";
    case EInputType.TEXTAREA:
      return "bg-green-50 text-green-700 border-green-200";
    case EInputType.EMAIL:
      return "bg-purple-50 text-purple-700 border-purple-200";
    case EInputType.PHONE:
      return "bg-orange-50 text-orange-700 border-orange-200";
    case EInputType.SELECT:
      return "bg-indigo-50 text-indigo-700 border-indigo-200";
    case EInputType.SINGLE_CHOICE:
      return "bg-pink-50 text-pink-700 border-pink-200";
    case EInputType.MULTI_CHOICE:
      return "bg-rose-50 text-rose-700 border-rose-200";
    case EInputType.ATTACHMENT:
      return "bg-amber-50 text-amber-700 border-amber-200";
    case EInputType.RATING:
      return "bg-yellow-50 text-yellow-700 border-yellow-200";
    case EInputType.NONE:
      return "bg-gray-50 text-gray-700 border-gray-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
};

export const InputTypeColumn = ({ row }: InputTypeColumnProps) => {
  const field = row.original;

  return <Badge className={`w-fit ${getInputTypeColor(field.inputType)}`}>{getInputTypeLabel(field.inputType)}</Badge>;
};
