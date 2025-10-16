"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export const ReactQueryProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 0, // Retry failed queries once
            refetchOnWindowFocus: false, // Do not refetch on window focus
            staleTime: Infinity, // Data is considered fresh indefinitely
          },
          mutations: {
            retry: 0, // Retry failed mutations once
          },
        },
      }),
  );

  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
};
