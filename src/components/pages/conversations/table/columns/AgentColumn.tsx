"use client";

import { Row } from "@tanstack/react-table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { IConversation, EConversationStatus } from "@/lib/types/conversations";
import { IUser } from "@/lib/types/user";
import { Avatar } from "../../../../shared/Avatar";
import { useGetUsers } from "@/lib/queries/user";
import { EPermission } from "@/lib/types/permission";
import * as Dialog from "../../dialogs";
import { useUserCurrent } from "@/components/providers/UserCurrentProvider";

interface AgentColumnProps {
  row: Row<IConversation>;
}

export const AgentColumn = ({ row }: AgentColumnProps) => {
  const { permissionCodes } = useUserCurrent();

  const isAssignForAllAgents = permissionCodes.includes(EPermission.CONVERSATIONS_ASSIGN_FOR_ALL_AGENTS);
  const agent = row.original.agent;
  const conversation = row.original;
  const { status } = conversation;

  // Nếu conversation đã DONE, không cho phép select agent
  if (status === EConversationStatus.DONE) {
    return <AgentItem agent={agent} />;
  }

  // Nếu có quyền phân bổ cho tất cả agents, hiển thị select box
  if (isAssignForAllAgents) {
    return <AgentSelectCell conversation={conversation} currentAgent={agent} />;
  }

  // Nếu không có quyền, hiển thị bình thường
  if (!agent) {
    return <div className="text-sm text-gray-500 italic">Chưa có nhân sự tiếp nhận</div>;
  }

  return <AgentItem agent={agent} />;
};

const AgentItem = ({ agent }: { agent: IUser | null }) => {
  if (!agent) {
    return <div className="flex min-w-0 items-center space-x-3">Không phân bổ</div>;
  }

  return (
    <div className="flex min-w-0 items-center space-x-3">
      <Avatar fullName={agent.fullName} avatarUrl={agent.avatarUrl} />
      <div className="flex min-w-0 flex-1 flex-col items-start">
        <div className="truncate font-medium text-gray-900" title={agent.fullName}>
          {agent.fullName}
        </div>
        <div className="truncate text-sm text-gray-500" title={agent.email}>
          {agent.email}
        </div>
      </div>
    </div>
  );
};

// Component để hiển thị select box cho agent
const AgentSelectCell = ({
  conversation,
  currentAgent,
}: {
  conversation: IConversation;
  currentAgent: IUser | null;
}) => {
  const { data: usersData, isLoading } = useGetUsers({ page: 1 });
  const { open } = Dialog.useDialogControl();

  if (isLoading) {
    return <div className="text-sm text-gray-500">Đang tải...</div>;
  }

  const agents = usersData?.items || [];

  const handleValueChange = (value: string) => {
    if (value === "unassigned") {
      open({
        name: "assign-agent",
        props: {
          conversation,
          selectedAgent: null,
        },
      });
    } else {
      const selectedAgent = agents.find((agent) => agent._id === value);
      open({
        name: "assign-agent",
        props: {
          conversation,
          selectedAgent: selectedAgent || null,
        },
      });
    }
  };

  return (
    <Select value={currentAgent?._id || "unassigned"} onValueChange={handleValueChange}>
      <SelectTrigger className="h-auto min-h-[50px] w-full cursor-pointer">
        <SelectValue placeholder="Chọn agent">
          {currentAgent ? (
            <AgentItem agent={currentAgent} />
          ) : (
            <span className="text-gray-500">Chưa có nhân sự tiếp nhận</span>
          )}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="unassigned" className="px-3 py-2">
          <span className="text-gray-500">Hủy phân bổ</span>
        </SelectItem>
        {agents.map((agent) => (
          <SelectItem key={agent._id} value={agent._id} className="px-3 py-2">
            <AgentItem agent={agent} />
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
