import { WidgetSetting } from "../types/widget.types";

// Singleton API Service
export class APIService {
  private static instance: APIService;
  private baseUrl: string;

  private constructor() {
    this.baseUrl = "http://localhost:3000/api";
  }

  public static getInstance(): APIService {
    if (!APIService.instance) {
      APIService.instance = new APIService();
    }
    return APIService.instance;
  }

  public setBaseUrl(url: string): void {
    this.baseUrl = url;
  }

  public async getWidgetSettingPublic(): Promise<WidgetSetting | null> {
    try {
      const response = await fetch(`${this.baseUrl}/widget-setting/public`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error("Get widget config failed:", error);
      return null;
    }
  }
}
