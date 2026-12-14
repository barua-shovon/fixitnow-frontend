import { DashboardSidebar } from "@/components/shared/DashboardSidebar";
import { Navbar } from "@/components/shared/navbar";
import { getMe } from "@/service/getMe";
import React from "react";

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
    const user = await getMe();
  return (
    <>
      {/* navbar */}
      <Navbar user={user} />
     
     <div className="flex min-h-[calc(100svh-4rem)] flex-col md:flex-row">
      <DashboardSidebar />
      <main className="flex-1 p-4 md:p-8">{children}</main>
    </div>
    </>
  );
};

export default DashboardLayout;
