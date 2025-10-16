"use client";
import { IWidget } from "@/lib/types/widget";
import { createContext, useContext, useEffect } from "react";
import { useGetWidgetSetting } from "@/lib/queries/widget-setting";

type WidgetContextType = {
  widgetSetting: IWidget;
};

const WidgetContext = createContext<WidgetContextType | null>(null);

export const WidgetProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: widgetSetting } = useGetWidgetSetting();

  // Hàm cập nhật màu theme
  const updateThemeColors = (themeColor: string) => {
    // Tạo các biến thể màu khác dựa trên themeColor
    const hoverColor = adjustColorBrightness(themeColor, 10);
    const activeColor = adjustColorBrightness(themeColor, -10);

    // Kiểm tra xem có đang ở dark mode không
    const isDarkMode = document.documentElement.classList.contains("dark");

    if (isDarkMode) {
      // Trong dark mode, tạo màu sáng hơn để đảm bảo contrast tốt
      const darkModeColor = adjustColorBrightness(themeColor, 20);
      document.documentElement.style.setProperty("--primary", darkModeColor);
      document.documentElement.style.setProperty("--sidebar-primary", darkModeColor);
    } else {
      // Light mode, sử dụng màu gốc
      document.documentElement.style.setProperty("--primary", themeColor);
      document.documentElement.style.setProperty("--sidebar-primary", themeColor);
    }

    // Set các biến thể màu (hover, active)
    document.documentElement.style.setProperty("--primary-hover", hoverColor);
    document.documentElement.style.setProperty("--primary-active", activeColor);
  };

  // Cập nhật CSS custom properties khi themeColor thay đổi
  useEffect(() => {
    if (widgetSetting?.themeColor) {
      updateThemeColors(widgetSetting.themeColor);
    }
  }, [widgetSetting?.themeColor]);

  if (!widgetSetting) {
    return null;
  }

  return <WidgetContext.Provider value={{ widgetSetting: widgetSetting }}>{children}</WidgetContext.Provider>;
};

// Hàm helper để điều chỉnh độ sáng của màu
const adjustColorBrightness = (color: string, percent: number): string => {
  // Chuyển đổi hex sang RGB
  const hex = color.replace("#", "");
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  // Điều chỉnh độ sáng
  const newR = Math.min(255, Math.max(0, Math.round(r + (r * percent) / 100)));
  const newG = Math.min(255, Math.max(0, Math.round(g + (g * percent) / 100)));
  const newB = Math.min(255, Math.max(0, Math.round(b + (b * percent) / 100)));

  // Chuyển đổi lại sang hex
  return `#${newR.toString(16).padStart(2, "0")}${newG.toString(16).padStart(2, "0")}${newB.toString(16).padStart(2, "0")}`;
};

export const useWidgetSetting = () => {
  const context = useContext(WidgetContext);
  if (!context) {
    throw new Error("useWidgetSetting must be used within a WidgetProvider");
  }
  return context;
};
