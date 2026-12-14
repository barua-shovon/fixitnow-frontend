"use client";

import { Button } from "@/components/ui/button";
import { payNow } from "../_actions/payNow";

export function PayButton(bookingId: { bookingId: string }) {
  return <Button onClick={() => payNow(bookingId.bookingId)}>pay</Button>;
}
