
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { FormField } from "./form-field";

interface InputFieldProps extends Omit<
  ComponentProps<"input">,
  "className"
> {
  label: string;
  required?: boolean;
  description?: string;
  error?: string;
  className?: string;
  wrapperClassName?: string;
  labelClassName?: string;
  descriptionClassName?: string;
}

export function InputField({
  id,
  label,
  required = false,
  description,
  error,
  className,
  wrapperClassName,
  labelClassName,
  descriptionClassName,
  ...inputProps
}: InputFieldProps) {
  const inputId =
    id ?? inputProps.name ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <FormField
      label={label}
      required={required}
      htmlFor={inputId}
      description={error || description}
      className={wrapperClassName}
      labelClassName={labelClassName}
      descriptionClassName={cn(
        error && "text-red-600",
        descriptionClassName
      )}
    >
      <input
        {...inputProps}
        id={inputId}
        aria-invalid={!!error}
        className={cn(
          "h-[60px] w-full rounded-lg border border-[#D0D5DD]",
          "bg-white px-4 text-lg text-[#202A44]",
          "outline-none transition-all",
          "placeholder:text-lg placeholder:font-semibold placeholder:text-[#98A2B3]",
          "focus:border-[#303A75] focus:ring-2 focus:ring-[#303A75]/10",
          "disabled:cursor-not-allowed disabled:bg-[#F2F4F7] disabled:text-[#98A2B3]",
          error && "border-red-500 focus:border-red-500 focus:ring-red-500/10",
          className
        )}
      />
    </FormField>
  );
}
