import React from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CodeLanguageSelectProps {
  onValueChange: (value: string) => void;
  options: string[];
  value: string;
}

export function CodeLanguageSelect({ onValueChange, options, value }: CodeLanguageSelectProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="h-8 w-36 border-0 bg-transparent text-sm text-gray-600 shadow-none transition-all hover:bg-white hover:shadow-sm">
        <SelectValue placeholder="Chọn ngôn ngữ" />
      </SelectTrigger>
      <SelectContent className="min-w-36">
        {options.map((option) => (
          <SelectItem key={option} value={option} className="capitalize">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
