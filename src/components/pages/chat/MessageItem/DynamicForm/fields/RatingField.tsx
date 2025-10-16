import { IFormField } from "@/lib/types/form-field";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Control } from "react-hook-form";

interface Props {
  field: IFormField;
  control: Control<any>;
}

export default function RatingField({ field, control }: Props) {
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
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => formField.onChange(rating.toString())}
                  className={`text-2xl transition-colors hover:text-yellow-400 ${
                    parseInt((formField.value as string) || "0") >= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
