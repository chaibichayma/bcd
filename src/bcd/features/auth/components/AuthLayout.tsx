
import type { ReactNode } from "react";
import { AuthBrandPanel } from "./AuthBrandPanel";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F5F7F3] lg:grid lg:grid-cols-2">
      <div className="hidden lg:block">
        <AuthBrandPanel />
      </div>

      <main className="flex min-h-screen items-center justify-center px-5 py-10">
        <div className="w-full max-w-[420px]">
          {children}
        </div>
      </main>
    </div>
  );
}
