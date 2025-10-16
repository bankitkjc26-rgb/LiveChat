import { EScenarioNodeType } from "@/lib/types/scenario-node";
import Select from "./Select";
import Form from "./Form";
import { IFormValue } from "@/lib/types/form-value";

interface Props {
  content:
    | {
        type: EScenarioNodeType.SELECT;
        value: string;
      }
    | {
        type: EScenarioNodeType.FORM;
        values: IFormValue[];
      };
  variant: "own" | "other";
}

export default function ExecutedScenarioNodeMessage({ content, variant }: Props) {
  const executedContent = content;

  const renderContent = () => {
    switch (executedContent.type) {
      case EScenarioNodeType.SELECT:
        return <Select value={executedContent.value} variant={variant} />;

      case EScenarioNodeType.FORM:
        return <Form values={executedContent.values} variant={variant} />;

      default:
        return null;
    }
  };

  return (
    <div className="space-y-2">
      {/* Hiển thị kết quả đã thực thi */}
      {renderContent()}
    </div>
  );
}
