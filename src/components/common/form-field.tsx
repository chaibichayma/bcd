
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  children: ReactNode;
  required?: boolean;
  htmlFor?: string;
  description?: string;
  className?: string;
  labelClassName?: string;
  descriptionClassName?: string;
}

export function FormField({
  label,
  children,
  required = false,
  htmlFor,
  description,
  className,
  labelClassName,
  descriptionClassName,
}: FormFieldProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "mb-3 block text-base font-semibold text-[#202A44]",
          labelClassName
        )}
      >
        {label}

        {required && (
          <span
            className="ml-1 text-red-600"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {children}

      {description && (
        <p
          className={cn(
            "mt-1 text-sm leading-6 text-[#667085]",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
