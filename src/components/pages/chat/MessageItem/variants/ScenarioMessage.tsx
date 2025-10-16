import { useConversation } from "@/components/providers/ConversationProvider";
import { useDedupe } from "@/lib/hooks/useDedupe";
import { useSendMessage } from "@/lib/queries/message";
import { EContentType } from "@/lib/types/message";
import { IScenario } from "@/lib/types/scenario";

interface Props {
  content: {
    text: string;
    scenarios: IScenario[];
  };
  variant: "own" | "other";
}

export default function ScenarioMessage({ content, variant }: Props) {
  const { conversation } = useConversation();
  const { sendMessage } = useSendMessage(conversation._id);
  const dedupe = useDedupe();

  const handleScenarioClick = async (scenario: IScenario) => {
    dedupe(() => {
      sendMessage({
        content: scenario,
        contentType: EContentType.SELECTED_SCENARIO,
      });
    });
  };

  return (
    <div className="space-y-2">
      {/* Text content */}
      {content.text && <div className="break-words whitespace-pre-wrap text-neutral-900">{content.text}</div>}

      {/* Scenario options */}
      {content.scenarios && content.scenarios.length > 0 && (
        <div className="space-y-2">
          <div className="mb-1 text-xs text-neutral-500">Chọn một tùy chọn:</div>
          {content.scenarios.map((scenario) => (
            <button
              key={scenario._id}
              onClick={() => handleScenarioClick(scenario)}
              className={`w-full cursor-pointer rounded-lg border p-3 text-left transition-all duration-200 hover:shadow-sm ${
                variant === "own"
                  ? "border-blue-200 bg-blue-50 hover:border-blue-300 hover:bg-blue-100"
                  : "border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-gray-100"
              } `}
            >
              <div className="mb-1 text-sm font-medium text-neutral-900">{scenario.name}</div>
              {scenario.description && <div className="text-xs text-neutral-600">{scenario.description}</div>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
