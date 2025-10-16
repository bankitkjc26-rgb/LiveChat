"use client";

import { Row } from "@tanstack/react-table";
import { IForm } from "@/lib/types/form";

interface CreatedAtColumnProps {
  row: Row<IForm>;
}

export const CreatedAtColumn = ({ row }: CreatedAtColumnProps) => {
  const form = row.original;
  const date = new Date(form.createdAt);

  return (
    <div className="text-sm text-gray-600">
      {date.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      })}
    </div>
  );
};
