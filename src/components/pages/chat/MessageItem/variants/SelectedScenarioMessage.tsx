import { IScenario } from "@/lib/types/scenario";

interface Props {
  content: IScenario;
  variant: "own" | "other";
}

export default function SelectedScenarioMessage({ content, variant }: Props) {
  return (
    <div className="space-y-2">
      <div className="mb-1 text-xs text-neutral-500">Đã chọn:</div>
      <div
        className={`w-full rounded-lg border p-3 ${
          variant === "own" ? "border-green-200 bg-green-50" : "border-green-200 bg-green-50"
        } `}
      >
        <div className="mb-1 text-sm font-medium text-neutral-900">{content.name}</div>
        {content.description && <div className="text-xs text-neutral-600">{content.description}</div>}
      </div>
    </div>
  );
}
