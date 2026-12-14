"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createBooking } from "../_actions/createBooking";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { redirect } from "next/navigation";

type Availability = {
  id: string;
  startTime: string;
  endTime: string;
};

const TechnicianAvailability = ({
  availability,
  serviceId,
}: {
  availability: Availability[];
  serviceId: string;
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [description, setDescription] = useState("");

  const handleBooking = async () => {
    if (!selectedId) {
      toast.error("Please select a time slot");
      return;
    }

    const { result } = await createBooking(
      selectedId as string,
      serviceId as string,
      description,
    );

    if (result && result.success) {
      toast.success("Booking requested successfully");
      redirect("/dashboard/customer");
    } else if (!result || !result.success) {
      toast.error(result.message || "request failed");
    }
  };

  return (
    <div className="space-y-3">
      <div className="space-y-3">
        <h3 className="font-semibold">Available time slots</h3>

        <div className="flex flex-wrap gap-2">
          {availability.map((slot) => {
            const isSelected = slot.id === selectedId;
            return (
              <Button
                type="button"
                variant={isSelected ? "default" : "outline"}
                onClick={() => setSelectedId(isSelected ? null : slot.id)}
                key={slot.id}
              >
                {slot.startTime} - {slot.endTime}
              </Button>
            );
          })}
        </div>
      </div>

      <div>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe your problem..."
        />
      </div>
      <Button
        onClick={handleBooking}
        size="lg"
        className="mt-auto self-start w-full"
      >
        {status ? status : "Book Now"}
      </Button>
    </div>
  );
};

export default TechnicianAvailability;
