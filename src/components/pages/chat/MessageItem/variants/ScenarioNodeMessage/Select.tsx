import { useConversation } from "@/components/providers/ConversationProvider";
import { useSendMessage } from "@/lib/queries/message";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { EScenarioNodeType, IScenarioNode, IScenarioNodeOption } from "@/lib/types/scenario-node";
import { EContentType } from "@/lib/types/message";

interface Props {
  node: IScenarioNode;
  variant: "own" | "other";
}

export default function Select({ node, variant }: Props) {
  const { conversation } = useConversation();
  const { sendMessage } = useSendMessage(conversation._id);
  const dedupe = useDedupe();

  const handleOptionClick = (option: IScenarioNodeOption) => {
    dedupe(() => {
      sendMessage({
        content: {
          nextNodeId: option.nextNodeId,
          type: EScenarioNodeType.SELECT,
          value: option.label,
        },
        contentType: EContentType.EXECUTED_SCENARIO_NODE,
      });
    });
  };

  return (
    <div className="space-y-2">
      <div className="mb-1 text-xs text-neutral-500">Chọn một tùy chọn:</div>
      {node.options?.map((option) => (
        <button
          key={option._id}
          onClick={() => handleOptionClick(option)}
          className={`w-full cursor-pointer rounded-lg border p-3 text-left transition-all duration-200 hover:shadow-sm ${
            variant === "own"
              ? "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100"
              : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
          }`}
        >
          <div className="text-sm font-medium text-neutral-900">{option.label}</div>
        </button>
      ))}
    </div>
  );
}
