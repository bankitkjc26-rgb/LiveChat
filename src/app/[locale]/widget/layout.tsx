import { ReactQueryProvider } from "@/components/providers/ReactQueryProvider";
import { AxiosProvider } from "@/components/providers/AxiosProvider";
import { SessionProvider } from "@/components/providers/SessionProvider";
import { WidgetProvider } from "@/components/providers/WidgetProvider";

type Props = {
  children: React.ReactNode;
};

export default function WidgetLayout({ children }: Props) {
  return (
    <ReactQueryProvider>
      <SessionProvider side="widget">
        <AxiosProvider side="widget">
          <WidgetProvider>{children}</WidgetProvider>
        </AxiosProvider>
      </SessionProvider>
    </ReactQueryProvider>
  );
}
