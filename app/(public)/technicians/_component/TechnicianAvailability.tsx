import { Button } from "@/components/ui/button";

type Availability = {
  id: string;
  startTime: string;
  endTime: string;
};

const TechnicianAvailability = async ({
  availability,
}: {
  availability: Availability[];
}) => {
  return (
    <div className="space-y-3">
      <h3 className="font-semibold">Available time slots</h3>

      <div className="flex flex-wrap gap-2">
        {availability.map((slot) => (
          <Button key={slot.id} variant="outline">
            {slot.startTime} - {slot.endTime}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default TechnicianAvailability;
