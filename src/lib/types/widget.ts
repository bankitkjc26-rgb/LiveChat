export enum EMinimizedWindowType {
  BAR = "bar",
  BUBBLE = "bubble",
}

export enum EPositionAlignTo {
  LEFT = "left",
  RIGHT = "right",
}

export enum EMobileWidgetMode {
  SAME_AS_DESKTOP = "same_as_desktop",
  CUSTOM_FOR_MOBILE = "custom_for_mobile",
}

export interface IWidget {
  _id: string;

  logoUrl: string | null;
  barTitle: string | null;

  themeColor: string;

  // desktop
  minimizedWindow: EMinimizedWindowType;
  positionAlignTo: EPositionAlignTo;
  positionSideSpacing: number;
  positionBottomSpacing: number;

  showOnMobile: boolean;
  mobileWidgetMode: EMobileWidgetMode;

  // mobile
  mobileMinimizedWindow: EMinimizedWindowType;
  mobilePositionAlignTo: EPositionAlignTo;
  mobilePositionSideSpacing: number;
  mobilePositionBottomSpacing: number;
}
