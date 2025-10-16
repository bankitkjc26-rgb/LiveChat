"use client";
import { Minimize2, X } from "lucide-react";
import { useGetWelcomeSetting } from "@/lib/queries/welcome-setting";
import Image from "next/image";
import { useConversation } from "@/components/providers/ConversationProvider";

export const RegisterPage = () => {
  const { data: welcomeSetting } = useGetWelcomeSetting();

  // Handler để thu nhỏ widget
  const handleMinimize = () => {
    // Gửi message event đến parent window để đóng widget
    window.parent.postMessage(
      {
        type: "CLOSE_WIDGET",
        action: "CLOSE_WIDGET",
        data: { reason: "minimize" },
      },
      "*", // Cho phép gửi đến bất kỳ origin nào, trong production nên chỉ định rõ origin
    );
  };

  if (!welcomeSetting) return null;

  return (
    <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4">
      {/* Logo và Title */}
      <div className="flex items-center space-x-3">
        {welcomeSetting.logoUrl && (
          <div className="flex h-10 w-10 items-center justify-center">
            <Image
              src={welcomeSetting.logoUrl}
              alt="Logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded object-cover"
            />
          </div>
        )}
        {welcomeSetting.headerTitle && (
          <h1 className="text-lg font-semibold text-gray-900">{welcomeSetting.headerTitle}</h1>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-1">
        <button
          onClick={handleMinimize}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-transparent text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          title="Thu nhỏ"
        >
          <Minimize2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export const ChatPage = () => {
  const { data: welcomeSetting } = useGetWelcomeSetting();
  const { conversation } = useConversation();

  // Handler để thu nhỏ widget
  const handleMinimize = () => {
    // Gửi message event đến parent window để đóng widget
    window.parent.postMessage(
      {
        type: "CLOSE_WIDGET",
        action: "CLOSE_WIDGET",
        data: { reason: "minimize" },
      },
      "*", // Cho phép gửi đến bất kỳ origin nào, trong production nên chỉ định rõ origin
    );
  };

  // Handler để đóng widget hoàn toàn
  const handleClose = () => {
    // Gửi message event đến parent window để đóng widget
    window.parent.postMessage(
      {
        type: "CLOSE_WIDGET",
        action: "CLOSE_WIDGET",
        data: { reason: "close" },
      },
      "*", // Cho phép gửi đến bất kỳ origin nào, trong production nên chỉ định rõ origin
    );
  };

  if (!welcomeSetting) return null;

  return (
    <div className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4">
      {/* Logo và Title */}
      <div className="flex items-center space-x-3">
        {welcomeSetting.logoUrl && (
          <div className="flex h-10 w-10 items-center justify-center">
            <Image
              src={welcomeSetting.logoUrl}
              alt="Logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded object-cover"
            />
          </div>
        )}
        {welcomeSetting.headerTitle && (
          <h1 className="text-lg font-semibold text-gray-900">{welcomeSetting.headerTitle}</h1>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center space-x-1">
        <button
          onClick={handleMinimize}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-transparent text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          title="Thu nhỏ"
        >
          <Minimize2 className="h-4 w-4" />
        </button>
        <button
          onClick={handleClose}
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-transparent text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          title="Đóng"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
