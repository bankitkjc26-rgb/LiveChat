import { AxiosProvider } from "@/components/providers/AxiosProvider";
import { ReactQueryProvider } from "@/components/providers/ReactQueryProvider";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { WidgetProvider } from "@/components/providers/WidgetProvider";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <ReactQueryProvider>
      <SessionProvider side="dashboard">
        <AxiosProvider side="dashboard">
          <WidgetProvider>{children}</WidgetProvider>
        </AxiosProvider>
      </SessionProvider>
    </ReactQueryProvider>
  );
}
