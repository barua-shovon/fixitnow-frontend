"use client";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { createBooking } from "../_actions/createBooking";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type Availability = {
  id: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
};

const TechnicianAvailability = ({
  availability,
  serviceId,
}: {
  availability: Availability[];
  serviceId: string;
}) => {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [description, setDescription] = useState("");
  const freeSlots = availability.filter((s) => !s.isBooked);

  const handleBooking = async () => {
    if (!selectedId) {
      toast.error("Please select a time slot");
      return;
    }

    const { result } = await createBooking(selectedId, serviceId, description);

    if (result && result.success) {
      toast.success("Booking requested successfully");
      router.push("/dashboard/customer");
    } else {
      toast.error(result.message || "request failed");
    }
  };

  return (
    <div className="space-y-3">
      <div className="space-y-3">
        <h3 className="font-semibold">Available time slots</h3>

        <div className="flex flex-wrap gap-2">
          {!freeSlots.length ? (
            <p className="text-sm text-muted-foreground border border-green-200  p-3 w-full">
              No free slots right now
            </p>
          ) : (
            freeSlots.map((slot) => {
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
            })
          )}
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
        Book Now
      </Button>
    </div>
  );
};

export default TechnicianAvailability;
