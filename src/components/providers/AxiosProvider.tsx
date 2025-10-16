"use client";

import { createContext, useContext, ReactNode, useMemo } from "react";
import { AxiosInstance } from "axios";
import Axios from "axios";
import { BASE_API_URL, ACCESS_TOKEN_KEY, VISITOR_TOKEN_KEY } from "@/lib/constants/config";
import { toast } from "sonner";

type AxiosContextType = {
  axiosInstance: AxiosInstance;
};

const AxiosContext = createContext<AxiosContextType | null>(null);

type Props = {
  children: ReactNode;
  side: "dashboard" | "widget";
};

export const AxiosProvider = ({ children, side }: Props) => {
  const key = useMemo(() => {
    return side === "dashboard" ? ACCESS_TOKEN_KEY : VISITOR_TOKEN_KEY;
  }, [side]);

  const axiosInstance = useMemo(() => {
    const instance = Axios.create({
      baseURL: BASE_API_URL,
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: false,
    });

    // Request interceptor
    instance.interceptors.request.use(
      async (config) => {
        const accessToken = localStorage.getItem(key);
        if (accessToken) {
          config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      },
    );

    // Response interceptor
    instance.interceptors.response.use(
      async (response) => response.data,
      async (error) => {
        if (error.response?.data) {
          const message = error.response.data.message;
          if (message) {
            console.log("API Error:", message);
            if (Array.isArray(message)) {
              // Hiển thị message array dưới dạng ReactNode list
              const messageList = (
                <ul className="list-inside list-disc space-y-1">
                  {message.map((msg, index) => (
                    <li key={index}>{msg}</li>
                  ))}
                </ul>
              );
              toast.error(messageList);
            } else {
              toast.error(message);
            }
          }
        }

        return Promise.reject(error);
      },
    );

    return instance;
  }, [key]);

  return <AxiosContext.Provider value={{ axiosInstance }}>{children}</AxiosContext.Provider>;
};

export const useAxios = () => {
  const context = useContext(AxiosContext);
  if (!context) {
    throw new Error("useAxios must be used within an AxiosProvider");
  }
  return context;
};
