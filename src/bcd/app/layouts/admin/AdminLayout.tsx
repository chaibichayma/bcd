
import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/sidebar";
import { Header } from "@/layouts/demo1/components/header";

export function AdminLayout() {
  return (
    <div className="flex min-h-screen w-full min-w-0 overflow-x-clip bg-[#F2F5FA]">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header />

        <main className="min-h-0 min-w-0 flex-1 bg-[#F2F5FA]">
          <div className="w-full min-w-0 px-3 py-4 sm:px-4 sm:py-5 md:px-6 md:py-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
