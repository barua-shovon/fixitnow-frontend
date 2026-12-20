import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Service } from "@/lib/type";
import { getServices } from "./service/_actions/getServices";
import ServiceCard from "./service/_components/serviceCard";

const FeaturedServices = async () => {
  const result = await getServices({});
  const services: Service[] = result?.data?.slice(0, 3) ?? [];

  if (services.length === 0) {
    return <p className="text-muted-foreground">No services available yet.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};

const HomePage = () => {
  return (
    <div className="mx-auto max-w-7xl space-y-20 px-4 py-16 sm:px-6 lg:px-8">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 text-center">
        <span className="rounded-full border px-3 py-1 text-sm text-muted-foreground">
          Your trusted home service platform
        </span>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl">
          Fix anything at home, booked in minutes
        </h1>
        <p className="max-w-xl text-muted-foreground">
          Find skilled plumbers, electricians and cleaners near you. Pick a
          time, pay securely, and track every job from your dashboard.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/service">
              Browse services <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/register">Become a technician</Link>
          </Button>
        </div>
      </section>

      {/* Featured services */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-bold">Featured services</h2>
          <Link
            href="/service"
            className="text-sm text-primary hover:underline"
          >
            View all
          </Link>
        </div>
        <Suspense
          fallback={
            <p className="text-muted-foreground">Loading services...</p>
          }
        >
          <FeaturedServices />
        </Suspense>
      </section>
    </div>
  );
};

export default HomePage;
