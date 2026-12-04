import { Outlet } from "react-router-dom";
import { Sidebar } from "./components/sidebar";
import { Header } from "@/layouts/demo1/components/header";


export function AdminLayout() {
  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />

      <div className="flex flex-1 min-w-0 flex-col min-h-screen">
        <Header />

        <main className="flex-1 min-w-0 bg-[#F2F5FA]">
  <div className="px-6 py-6">
    <Outlet />
  </div>
</main>
      </div>
    </div>
  );
}