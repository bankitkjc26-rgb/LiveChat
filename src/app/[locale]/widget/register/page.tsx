import { WidgetForm } from "@/components/pages/widget/WidgetForm";
import * as Header from "@/components/pages/widget/Header";

export default function WidgetRegisterPage() {
  return (
    <div className="flex h-screen flex-col">
      {/* Header - Fixed at top */}
      <Header.RegisterPage />

      <div className="flex-1 overflow-hidden">
        <WidgetForm />
      </div>
    </div>
  );
}
