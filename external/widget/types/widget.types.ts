// Widget Types và Interfaces
export interface WidgetState {
  isOpen: boolean;
  mounted: boolean;
}

export interface WidgetSetting {
  logoUrl: string | null;
  barTitle: string | null;
  themeColor: string;

  minimizedWindow: "bubble" | "bar";
  positionAlignTo: "left" | "right";
  positionSideSpacing: number;
  positionBottomSpacing: number;

  showOnMobile: true;
  mobileWidgetMode: "same_as_desktop" | "custom_for_mobile";
  mobileMinimizedWindow: "bubble" | "bar";
  mobilePositionAlignTo: "right" | "left";
  mobilePositionBottomSpacing: number;
  mobilePositionSideSpacing: number;
}

export interface MessageData {
  type: string;
  action?: string;
  data?: any;
}

export interface WidgetElements {
  container: HTMLDivElement | null;
  iframeContainer: HTMLDivElement | null;
  iframe: HTMLIFrameElement | null;
  chatButton: HTMLButtonElement | null;
}

// Event types
export type WidgetEventType = "WIDGET_EVENT" | "CLOSE_WIDGET";
export type WidgetActionType = "NEW_MESSAGE" | "CLOSE_WIDGET";

// Public API interface
export interface IChatWidget {
  open(): void;
  close(): void;
  toggle(): void;
  isOpen(): boolean;
}
