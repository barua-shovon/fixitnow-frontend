import React, { Suspense } from "react";
import { TableDemo } from "./_components/Table";
import { TableSkeleton } from "./_components/TableSkeleton";

const CustomerDashboard = () => {
  
  return (
    <div className="flex   min-h-svh w-full   justify-center p-6 md:p-10">
      <div className="max-w-7xl">
        <Suspense fallback={<TableSkeleton />}>
          <TableDemo />
        </Suspense>
      </div>
    </div>
  );
};

export default CustomerDashboard;
