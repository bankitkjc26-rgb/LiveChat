import { DashboardBody } from "@/components/pages/dashboard/DashboardBody";
import { DashboardTitle } from "@/components/pages/dashboard/DashboardTitle";
import * as Dialog from "@/components/pages/form-fields/dialogs";
import { FormFieldsTable } from "@/components/pages/form-fields/table/FormFieldsTable";
import { FormTitle } from "@/components/pages/form-fields/FormTitle";

interface FormFieldsPageProps {
  params: Promise<{
    "form-id": string;
  }>;
}

export default async function FormFieldsPage({ params }: FormFieldsPageProps) {
  const p = await params;
  const formId = p["form-id"];

  return (
    <DashboardBody>
      <Dialog.Outer>
        <div className="flex items-center justify-between">
          <DashboardTitle title="Quản lý Trường Biểu mẫu" description="Quản lý các trường trong biểu mẫu" />
          <Dialog.ButtonCreateFormField formId={formId} />
        </div>
        <FormTitle formId={formId} />
        <FormFieldsTable formId={formId} />
        <Dialog.Inner />
      </Dialog.Outer>
    </DashboardBody>
  );
}
