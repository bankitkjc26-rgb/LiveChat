export interface ISettings {
  id: string;
  domain: string;
  licenseId: string;
  minimizedWindow: "bar" | "bubble";
  themeMode: "light" | "dark";
  themeColor: string;
  positionAlignTo: "right" | "left";
  positionSideSpacing: number;
  positionBottomSpacing: number;
  chatWidgetVisibility: "always_visible" | "hide_until_activated" | "always_hidden";
  showOnMobile: boolean;
  mobileWidgetMode: "same_as_desktop" | "custom_for_mobile";
  mobileMinimizedWindow: "bar" | "bubble";
  mobilePositionAlignTo: "right" | "left";
  mobilePositionSideSpacing: number;
  mobilePositionBottomSpacing: number;
  mobileChatWidgetVisibility: "always_visible" | "hide_until_activated" | "always_hidden";
  showLogo: boolean;
  showAgentPhoto: boolean;
  enableCustomerSoundNotification: boolean;
  enableCustomerRating: boolean;
  enableChatTranscriptDownload: boolean;
  whiteLabelWidget: boolean;
  chatAssignmentMode: "auto" | "manual";
}
