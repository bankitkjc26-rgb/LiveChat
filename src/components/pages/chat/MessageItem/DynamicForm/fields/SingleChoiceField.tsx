import { IFormField } from "@/lib/types/form-field";
import { Label } from "@/components/ui/label";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Control } from "react-hook-form";

interface Props {
  field: IFormField;
  control: Control<any>;
}

export default function SingleChoiceField({ field, control }: Props) {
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
                  <input
                    type="radio"
                    id={`${field._id}-${index}`}
                    value={option}
                    checked={(formField.value || "") === option}
                    onChange={() => formField.onChange(option)}
                    className="text-primary focus:ring-primary h-4 w-4"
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
