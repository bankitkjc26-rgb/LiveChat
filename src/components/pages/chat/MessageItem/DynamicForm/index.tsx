import { IFormField, EInputType } from "@/lib/types/form-field";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Form as FormUI } from "@/components/ui/form";
import { useMemo, useState } from "react";
import { AttachmentFile } from "../../Composer/types";
import { useUploadFiles } from "@/lib/queries/file";
import {
  TextField,
  TextareaField,
  SelectField,
  SingleChoiceField,
  MultiChoiceField,
  RatingField,
  AttachmentField,
} from "./fields";
import { IForm } from "@/lib/types/form";
import { IFormValue } from "@/lib/types/form-value";
import { IFile } from "@/lib/types/file";

interface Props {
  dynamicForm: IForm;
  onSubmitDynamicForm: (formValues: IFormValue[]) => void;
}

type FormData = Record<string, string>;

// Tạo schema validation từ form fields
const createValidationSchema = (form: IForm) => {
  if (!form.fields) return z.object({});

  const schemaFields: Record<string, z.ZodTypeAny> = {};

  form.fields.forEach((field) => {
    let fieldSchema: z.ZodTypeAny;

    switch (field.inputType) {
      case EInputType.EMAIL:
        fieldSchema = z.email("Email không hợp lệ");
        break;
      case EInputType.PHONE:
        fieldSchema = z.string("Phải nhập thông tin");
        break;
      case EInputType.TEXT:
      case EInputType.TEXTAREA:
      case EInputType.SELECT:
      case EInputType.SINGLE_CHOICE:
      case EInputType.MULTI_CHOICE:
      case EInputType.RATING:
      case EInputType.ATTACHMENT:
      default:
        fieldSchema = z.string("Phải nhập thông tin");
        break;
    }

    // Thêm required validation nếu field bắt buộc
    if (field.required) {
      fieldSchema = (fieldSchema as z.ZodString).min(1, `${field.label} là bắt buộc`);
    } else {
      fieldSchema = fieldSchema.optional();
    }

    schemaFields[field._id] = fieldSchema;
  });

  return z.object(schemaFields);
};

export default function DynamicForm({ dynamicForm, onSubmitDynamicForm }: Props) {
  const schema = useMemo(() => createValidationSchema(dynamicForm), [dynamicForm]);

  // Tạo default values cho tất cả fields
  const defaultValues = useMemo(() => {
    const values: Record<string, string> = {};
    dynamicForm.fields?.forEach((field) => {
      values[field._id] = "";
    });
    return values;
  }, [dynamicForm.fields]);

  const form = useForm<FormData>({
    resolver: zodResolver(schema) as any,
    defaultValues,
  });

  const [images, setImages] = useState<AttachmentFile[]>([]);
  const [files, setFiles] = useState<AttachmentFile[]>([]);
  const uploadFilesMutation = useUploadFiles();
  const isDirty = form.formState.isDirty;
  const isSubmitting = form.formState.isSubmitting;

  const onSubmit = async (data: Record<string, any>) => {
    const promises = Object.entries(data).map(async ([fieldId, value]) => {
      const field = dynamicForm.fields.find((f) => f._id === fieldId);
      if (!field) return null;

      if (field.inputType === EInputType.ATTACHMENT) {
        const fls = files.filter((f) => f.fieldId === fieldId);
        const imgs = images.filter((i) => i.fieldId === fieldId);

        const attachment: {
          images: IFile[];
          files: IFile[];
        } = {
          images: [],
          files: [],
        };

        if (imgs.length > 0) {
          const uploadedImgs = await uploadFilesMutation.mutateAsync(imgs.map((i) => i.file));
          attachment.images = uploadedImgs;
        }

        if (fls.length > 0) {
          const uploadedFls = await uploadFilesMutation.mutateAsync(fls.map((f) => f.file));
          attachment.files = uploadedFls;
        }

        return {
          fieldName: field.fieldName,
          label: field.label,
          value: attachment,
          order: field.order,
          inputType: field.inputType,
        };
      }

      return {
        fieldName: field.fieldName,
        label: field.label,
        value: value,
        order: field.order,
        inputType: field.inputType,
      };
    });

    const formValues = await Promise.all(promises);
    onSubmitDynamicForm(formValues.filter(Boolean) as IFormValue[]);
  };

  const renderField = (field: IFormField) => {
    switch (field.inputType) {
      case EInputType.TEXT:
      case EInputType.EMAIL:
      case EInputType.PHONE:
        return <TextField key={field._id} field={field} control={form.control} />;

      case EInputType.TEXTAREA:
        return <TextareaField key={field._id} field={field} control={form.control} />;

      case EInputType.SELECT:
        return <SelectField key={field._id} field={field} control={form.control} />;

      case EInputType.SINGLE_CHOICE:
        return <SingleChoiceField key={field._id} field={field} control={form.control} />;

      case EInputType.MULTI_CHOICE:
        return <MultiChoiceField key={field._id} field={field} control={form.control} />;

      case EInputType.RATING:
        return <RatingField key={field._id} field={field} control={form.control} />;

      case EInputType.ATTACHMENT:
        return (
          <AttachmentField
            key={field._id}
            field={field}
            control={form.control}
            images={images}
            setImages={setImages}
            files={files}
            setFiles={setFiles}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="@ w-full space-y-3 @[320px]:w-[250px] @[480px]:w-[350px] @[640px]:w-[450px] @[1024px]:w-[550px]">
      <FormUI {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pb-2">
          <div className="space-y-4">{dynamicForm.fields.map(renderField)}</div>
          <Button
            type="submit"
            className="w-full cursor-pointer"
            variant={"default"}
            disabled={uploadFilesMutation.isPending || isSubmitting || !isDirty}
          >
            {uploadFilesMutation.isPending || isSubmitting ? "Đang xử lý..." : "Gửi"}
          </Button>
        </form>
      </FormUI>
    </div>
  );
}
