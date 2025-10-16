"use client";

import { Row } from "@tanstack/react-table";
import { IForm } from "@/lib/types/form";
import { useRouter } from "next/navigation";

interface NameColumnProps {
  row: Row<IForm>;
}

export const NameColumn = ({ row }: NameColumnProps) => {
  const form = row.original;
  const router = useRouter();

  const handleClick = () => {
    router.push(`/dashboard/forms/${form._id}/form-fields`);
  };

  return (
    <div className="flex flex-col">
      <button
        onClick={handleClick}
        className="cursor-pointer text-left font-medium text-gray-900 transition-colors duration-200 hover:text-blue-600"
        title="Nhấn để xem trường biểu mẫu"
      >
        {form.name}
      </button>
      {form.description && <div className="mt-1 text-sm text-gray-500">{form.description}</div>}
    </div>
  );
};
