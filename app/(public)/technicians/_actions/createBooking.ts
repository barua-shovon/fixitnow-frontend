"use server";
import { cookies } from "next/headers";

export const createBooking = async (
  availabilityId: string,
  serviceId: string,
  description: string,
) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const payload = {
    availabilityId,
    serviceId,
    description,
  };

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/bookings`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie: `accessToken=${accessToken}`,
    },
    body: JSON.stringify(payload),
  });

  const result = await res.json();

  // console.log(result?.data?.id, "bookingid");

  // const resultStatus = await fetch(
  //   `${process.env.BACKEND_API_URL}/api/bookings/${result?.data?.id}`,
  //   {
  //     headers: {
  //       cookie: `accessToken=${accessToken}`,
  //     },
  //   },
  // );

  // const BookingStatus = await resultStatus.json();

  // const status = BookingStatus.data?.status
  // console.log(status, "bookingStatus");


  return { result};
};
