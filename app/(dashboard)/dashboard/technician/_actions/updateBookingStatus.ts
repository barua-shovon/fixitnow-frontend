"use server";
import { BookingStatus } from "@/lib/type";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const updateBookingStatus = async (
  bookingId: string,
  status: BookingStatus,
) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/bookings/${bookingId}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify({ status }),
    },
  );

  const result = await res.json();
  if (result.success) {
    revalidatePath("/dashboard/technician/bookings");
  }
  
  return result;
};
