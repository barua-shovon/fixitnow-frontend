import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getTechnician } from "../_actions/getTechnician";
import Image from "next/image";
import TechnicianAvailability from "./TechnicianAvailability";

const TechnicianDetails = async ({ id , serviceId}: { id: string , serviceId: string }) => {
  const { result, availability } = await getTechnician(id);

  const technician = result.data;

  return (
    <Card>
      <CardContent className="flex flex-col gap-6 md:flex-row">
        {/* Left: image */}
        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted md:w-64 md:shrink-0">
          <Image
            src={technician.image || "/images/placeholder.jpg"}
            alt="card image"
            fill
            className="object-cover"
          />
        </div>

        {/* Divider: vertical on desktop, horizontal on mobile */}
        <Separator
          orientation="vertical"
          className="hidden self-stretch md:block"
        />
        <Separator className="md:hidden" />

        {/* Right: details */}
        <div className="flex flex-1 flex-col gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              {technician.user?.name ?? "Technician"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {technician.experience} years of experience
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {technician.skills.map((skill: string) => (
              <Badge key={skill} variant="secondary">
                {skill}
              </Badge>
            ))}
          </div>

          <div>
            <span className="text-xs uppercase text-muted-foreground">
              Starting from
            </span>
            <p className="text-xl font-semibold">{technician.pricing}</p>
          </div>

          <TechnicianAvailability serviceId={serviceId} availability={availability} />

          {/* mt-auto pushes the button to the bottom, as in your sketch
          <Button size="lg" className="mt-auto self-start w-full">
            Book now
          </Button> */}
        </div>
      </CardContent>
    </Card>
  );
};

export default TechnicianDetails;
