import { Link as RouterLink, type LinkProps } from "react-router";
import { cn } from "@/lib/utils";

interface AppLinkProps extends LinkProps {
  title?: string;
  className?: string;
}

export function Link({
  title,
  className,
  children,
  ...props
}: AppLinkProps) {
  return (
    <RouterLink
      {...props}
      className={cn(
        "text-lg font-semibold text-[#303A75] transition-colors hover:underline",
        className
      )}
    >
      {title || children}
    </RouterLink>
  );
}