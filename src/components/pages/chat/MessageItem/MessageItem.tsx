import { EContentType, ESenderType, IMessage } from "@/lib/types/message";
import { cn } from "@/lib/utils";
import { getBubbleClasses, getGroupSpacing, getRadiusClasses } from "./utils";
import TextMessage from "./variants/TextMessage";
import NotificationMessage from "./variants/NotificationMessage";
import AttachmentMessage from "./variants/AttachmentMessage";
import ScenarioMessage from "./variants/ScenarioMessage";
import SelectedScenarioMessage from "./variants/SelectedScenarioMessage";
import ScenarioNodeMessage from "./variants/ScenarioNodeMessage";
import ExecutedScenarioNodeMessage from "./variants/ExecutedScenarioNodeMessage";
import SenderAvatar from "./SenderAvatar";
import { useProfile } from "@/components/providers/ProfileProvider";
import { useIsReadByOther } from "./hooks/useIsReadByOther";
import { useIsUnreadByOwn } from "./hooks/useIsUnreadByOwn";
import { InView } from "./InView";
import { useMarkMessageAsReadByOwn } from "@/lib/queries/message";

type Props = {
  message: IMessage;
  isFirstInGroup: boolean;
  isLastInGroup: boolean;
};

export const MessageItem = ({ message, isFirstInGroup, isLastInGroup }: Props) => {
  const { profile } = useProfile();

  const currentUserId = profile?._id;
  const isOwnMessage = !!currentUserId && message.sender._id === currentUserId;
  const bubbleClasses = getBubbleClasses(isOwnMessage);
  const radiusClasses = getRadiusClasses(isOwnMessage, isFirstInGroup, isLastInGroup);
  const spacing = getGroupSpacing(isFirstInGroup, isLastInGroup);
  const variant = isOwnMessage ? "own" : "other";
  const isReadByOther = useIsReadByOther(message.seq, message.sender._id);
  const isUnReadByOwn = useIsUnreadByOwn(message.seq);
  const markMessageAsReadByOwn = useMarkMessageAsReadByOwn();

  const renderContent = () => {
    switch (message.contentType) {
      case EContentType.NOTIFICATION:
        return <NotificationMessage text={message.content} />;
      case EContentType.TEXT:
        return <TextMessage text={message.content} variant={variant} />;
      case EContentType.ATTACHMENT:
        return <AttachmentMessage content={message.content} variant={variant} />;
      case EContentType.SCENARIO:
        return <ScenarioMessage content={message.content} variant={variant} />;
      case EContentType.SELECTED_SCENARIO:
        return <SelectedScenarioMessage content={message.content} variant={variant} />;
      case EContentType.SCENARIO_NODE:
        return <ScenarioNodeMessage content={message.content} variant={variant} />;
      case EContentType.EXECUTED_SCENARIO_NODE:
        return <ExecutedScenarioNodeMessage content={message.content} variant={variant} />;
      default:
        return null;
    }
  };

  const isNotification = message.contentType === EContentType.NOTIFICATION;
  if (isNotification) {
    return (
      <div className={cn("flex w-full", spacing, "justify-center")}>
        <div className="my-2 max-w-[80%] text-center text-[11px] text-neutral-500">{renderContent()}</div>
      </div>
    );
  }

  return (
    <InView
      onInView={() => {
        if (isUnReadByOwn) {
          markMessageAsReadByOwn(message);
        }
      }}
    >
      <div className={cn("@container flex w-full", spacing, isOwnMessage ? "justify-end" : "justify-start")}>
        <div className={cn("flex w-full items-end justify-start gap-2", isOwnMessage && "flex-row-reverse")}>
          <SenderAvatar message={message} isLastInGroup={isLastInGroup} />
          <div
            className={cn(
              "@ relative min-w-[150px] bg-white @[320px]:max-w-[90%] @[640px]:max-w-[80%] @[1024px]:max-w-[65%]",
              radiusClasses,
            )}
          >
            <div className={cn(bubbleClasses, radiusClasses, "border border-neutral-200 px-3 py-2")}>
              <Header message={message} isFirstInGroup={isFirstInGroup} />
              {renderContent()}
              <div className={`mt-1 flex items-center gap-1 text-[11px] text-neutral-400`}>
                <span>{new Date(message.createdAt).toLocaleString()}</span>
                {isReadByOther && (
                  <>
                    <span>•</span>
                    <span>Đã đọc</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </InView>
  );
};

const Header = ({ message, isFirstInGroup }: { message: IMessage; isFirstInGroup: boolean }) => {
  if (!isFirstInGroup) return null;

  if (message.senderType === ESenderType.BOT) {
    return <div className="mb-1 text-sm font-medium text-neutral-500">{message.sender.fullName}</div>;
  }

  return (
    <div className="mb-1 text-sm font-medium text-neutral-500">
      {message.sender.fullName || message.sender.username}
    </div>
  );
};
