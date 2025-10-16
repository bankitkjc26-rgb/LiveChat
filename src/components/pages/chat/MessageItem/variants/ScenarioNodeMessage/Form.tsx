import { EScenarioNodeType, IScenarioNode } from "@/lib/types/scenario-node";
import DynamicForm from "../../DynamicForm";
import { IFormValue } from "@/lib/types/form-value";
import { useConversation } from "@/components/providers/ConversationProvider";
import { useSendMessage } from "@/lib/queries/message";
import { EContentType } from "@/lib/types/message";

interface Props {
  node: IScenarioNode;
  variant: "own" | "other";
}

export default function Form({ node }: Props) {
  const { conversation } = useConversation();
  const { sendMessage } = useSendMessage(conversation._id);

  const onSubmitDynamicForm = (formValues: IFormValue[]) => {
    sendMessage({
      content: {
        nextNodeId: node.nextNodeId,
        type: EScenarioNodeType.FORM,
        values: formValues,
      },
      contentType: EContentType.EXECUTED_SCENARIO_NODE,
    });
  };

  if (!node.form) return null;

  return <DynamicForm dynamicForm={node.form} onSubmitDynamicForm={onSubmitDynamicForm} />;
}
