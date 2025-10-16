import { IFormField } from "@/lib/types/form-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Control } from "react-hook-form";

interface Props {
  field: IFormField;
  control: Control<any>;
}

export default function MultiChoiceField({ field, control }: Props) {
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
            <div className="space-y-2">
              {field.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox
                    id={`${field._id}-${index}`}
                    checked={formField.value ? (formField.value as string).split(",").includes(option) : false}
                    onCheckedChange={(checked) => {
                      const currentValues = formField.value ? (formField.value as string).split(",") : [];
                      const newValues = checked
                        ? [...currentValues, option]
                        : currentValues.filter((v: string) => v !== option);
                      formField.onChange(newValues.join(","));
                    }}
                  />
                  <Label htmlFor={`${field._id}-${index}`} className="cursor-pointer text-sm">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
