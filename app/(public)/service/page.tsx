import { AllServices } from "./_components/AllServices";
import { ServiceFilters } from "./_components/ServiceFilters";
import Searchbar from "./_components/Searchbar";

const ServicePage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  return (
    <>
      <div className="mx-auto max-w-7xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          {/* <div className="text-3xl font-bold ">Services</div> */}
          <ServiceFilters/>
          {/* <Searchbar /> */}
        </div>
        <AllServices searchParams={searchParams} />
      </div>
    </>
  );
};

export default ServicePage;
