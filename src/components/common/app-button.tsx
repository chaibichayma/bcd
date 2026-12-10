
import type { ReactNode } from "react";
import { LoaderCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type AppButtonVariant =
  | "primary"
  | "secondary"
  | "tertiary"
  | "outline-blue"
  | "danger"
  | "burgundy";

interface AppButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "variant" | "children"> {
  variant?: AppButtonVariant;
  label: string;
  icon?: ReactNode;
  rightIcon?: ReactNode;
  isLoading?: boolean;
  className?: string;
}

const buttonVariants: Record<AppButtonVariant, string> = {
  primary: [
    "h-[50px] rounded-lg border border-[#303A75]",
    "bg-[#303A75] px-3 text-xl font-semibold text-white",
    "hover:bg-[#252E65] hover:text-white",
  ].join(" "),

  secondary: [
  "h-[50px] min-w-[150px] rounded-lg border border-[#D0D5DD]",
  "bg-[#F1F4FA] px-4 text-xl font-semibold text-[#48566A]",
  "hover:bg-[#E8EDF5]",
].join(" "),

  tertiary: [
    "h-auto rounded-lg border-0 bg-transparent px-2 py-2",
    "text-xl font-bold text-[#42769B] shadow-none",
    "hover:bg-transparent hover:text-[#315E7D]",
  ].join(" "),

  "outline-blue": [
    "h-[50px] rounded-lg border border-[#D0D5DD]",
    "bg-white px-5 text-lg font-semibold text-[#303A75]",
    "hover:bg-[#F7F8FC] hover:text-[#303A75]",
  ].join(" "),

  danger: [
    "h-[50px] rounded-lg border border-[#E00012]",
    "bg-[#E00012] px-7 text-xl font-bold text-white",
    "hover:bg-[#C90010] hover:text-white",
    "focus-visible:ring-2 focus-visible:ring-red-500",
  ].join(" "),

 burgundy: [
  "h-[50px] rounded-lg border border-[#781C1C]",
  "bg-[#781C1C] px-6 text-lg font-bold text-white",
  "hover:bg-[#641616] hover:text-white",
  "focus-visible:ring-2 focus-visible:ring-[#781C1C]",
].join(" "),
};

export function AppButton({
  variant = "secondary",
  label,
  icon,
  rightIcon,
  isLoading = false,
  disabled,
  className,
  ...props
}: AppButtonProps) {
  return (
    <Button
      {...props}
      variant="outline"
      disabled={disabled || isLoading}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-colors",
        buttonVariants[variant],
        className,
      )}
    >
      {isLoading ? (
        <LoaderCircle className="size-5 animate-spin" />
      ) : (
        icon
      )}

      <span>{label}</span>

      {!isLoading && rightIcon}
    </Button>
  );
}
