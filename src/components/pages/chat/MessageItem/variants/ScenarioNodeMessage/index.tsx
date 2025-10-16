import { IScenarioNode, EScenarioNodeType } from "@/lib/types/scenario-node";
import Message from "./Message";
import Select from "./Select";
import Form from "./Form";

interface Props {
  content: IScenarioNode;
  variant: "own" | "other";
}

export default function ScenarioNodeMessage({ content, variant }: Props) {
  const renderContent = () => {
    switch (content.nodeType) {
      case EScenarioNodeType.SELECT:
        return <Select node={content} variant={variant} />;

      case EScenarioNodeType.FORM:
        return <Form node={content} variant={variant} />;

      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {/* Luôn hiển thị message ở trên */}
      {content.message && <Message message={content.message} />}
      {/* Hiển thị content tương ứng với nodeType */}
      {renderContent()}
    </div>
  );
}
