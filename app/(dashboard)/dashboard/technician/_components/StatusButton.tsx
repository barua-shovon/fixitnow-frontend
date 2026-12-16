"use client";

import { Button } from "@/components/ui/button";
import { updateBookingStatus } from "../_actions/updateBookingStatus";
import { BookingStatus } from "@/lib/type";
import { toast } from "sonner";

type payload = {
  bookingId: string;
  status: BookingStatus;
  vari?: "default" | "destructive" | "outline" | "secondary";
  label: string;
};

export function StatusButton({ bookingId, status, label, vari }: payload) {
  const handleBookingStatus = async () => {
    const result = await updateBookingStatus(bookingId, status);
    if (result && result.success) {
      toast.success(result.message);
    } else {
      toast.error(result.message);
    }
  };
  return (
    <Button variant={vari} onClick={handleBookingStatus}>
      {label}
    </Button>
  );
}
