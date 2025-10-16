import { Avatar } from "@/components/shared/Avatar";
import { ESenderType, IMessage } from "@/lib/types/message";

type Props = {
  message: IMessage;
  variant?: "own" | "other";
  isLastInGroup: boolean;
};

export default function SenderAvatar({ message, isLastInGroup }: Props) {
  if (!isLastInGroup) return <div className="h-10 w-10 flex-shrink-0" />;

  if (message.senderType === ESenderType.BOT) {
    return (
      <Avatar
        fullName={message.sender.fullName}
        avatarUrl={message.sender.avatarUrl}
        size="md"
        className="flex-shrink-0"
      />
    );
  }

  return (
    <Avatar
      fullName={message.sender.fullName || message.sender.username}
      avatarUrl={message.sender.avatarUrl}
      size="md"
      className="flex-shrink-0"
    />
  );
}
