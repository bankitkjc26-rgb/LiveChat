import { Check } from "lucide-react";

interface Props {
  value: string;
  variant: "own" | "other";
}

export default function Select({ value, variant }: Props) {
  return (
    <div className="space-y-2">
      <div className="mb-1 text-xs text-neutral-500">Đã chọn:</div>
      <div
        className={`flex items-center gap-2 rounded-lg border p-3 ${
          variant === "own" ? "border-green-200 bg-green-50" : "border-green-200 bg-green-50"
        }`}
      >
        <Check className="h-4 w-4 text-green-600" />
        <div className="text-sm font-medium text-neutral-900">{value}</div>
      </div>
    </div>
  );
}
