"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useGetForms } from "@/lib/queries/form";

interface FormSelectorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export const FormSelector = ({
  value,
  onChange,
  placeholder = "Chọn biểu mẫu",
  className = "h-10",
}: FormSelectorProps) => {
  // Fetch forms data
  const { data: formsData } = useGetForms({ limit: 100 });
  console.log(value);
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className={`w-full ${className}`}>
        <SelectValue placeholder={placeholder}>
          {value && formsData?.items?.find((form) => form._id === value)?.name}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {formsData?.items?.map((form) => (
          <SelectItem key={form._id} value={form._id}>
            <div className="flex flex-col">
              <span className="font-medium">{form.name}</span>
              {form.description && <span className="text-xs text-gray-500">{form.description}</span>}
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
