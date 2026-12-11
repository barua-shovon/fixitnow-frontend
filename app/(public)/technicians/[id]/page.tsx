import React from "react";
import TechnicianDetails from "../_component/TechnicianDetails";
import TechnicianReviews from "../_component/TechnicianReviews";

const TechnicianPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ serviceId?: string }>;
}) => {
  // await new Promise((r) => setTimeout(r, 10000));
  const { id } = await params;
  const { serviceId } = await searchParams;

  console.log(serviceId, "searchparams");

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      <TechnicianDetails serviceId={serviceId as string} id={id} />
      <TechnicianReviews id={id} />
    </div>
  );
};

export default TechnicianPage;
