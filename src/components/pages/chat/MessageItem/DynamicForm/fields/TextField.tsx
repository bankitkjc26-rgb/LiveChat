import { IFormField, EInputType } from "@/lib/types/form-field";
import { Input } from "@/components/ui/input";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Control } from "react-hook-form";

interface Props {
  field: IFormField;
  control: Control<any>;
}

export default function TextField({ field, control }: Props) {
  return (
    <FormField
      key={field._id}
      control={control}
      name={field._id}
      render={({ field: formField }) => (
        <FormItem>
          <FormLabel className="text-sm font-medium">
            {field.label}
            {field.required && <span className="ml-1 text-red-500">*</span>}
          </FormLabel>
          <FormControl>
            <Input
              type={
                field.inputType === EInputType.EMAIL ? "email" : field.inputType === EInputType.PHONE ? "tel" : "text"
              }
              placeholder={`Nhập ${field.label.toLowerCase()}`}
              value={formField.value || ""}
              onChange={formField.onChange}
              onBlur={formField.onBlur}
              name={formField.name}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
