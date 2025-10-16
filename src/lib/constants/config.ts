export const IS_MOCK_DATA = process.env.NEXT_PUBLIC_IS_MOCK_DATA === "true";
export const BASE_API_URL = process.env.NEXT_PUBLIC_API_URL as string;
export const BASE_SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL as string;
export const WIDGET_TRACKING_SCRIPT_URL = process.env.NEXT_PUBLIC_WIDGET_TRACKING_SCRIPT_URL as string;
export const BASE_API_UPLOAD_URL = process.env.NEXT_PUBLIC_API_UPLOAD_URL as string;

export const ACCESS_TOKEN_KEY = "klive_access_token";
export const VISITOR_TOKEN_KEY = "klive_visitor_token";
export const REFRESH_TOKEN_KEY = "klive_refresh_token";
export const SIDEBAR_STORAGE_KEY = "klive_dashboard_sidebar_collapsed";
