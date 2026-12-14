"use server";
import { cookies } from "next/headers";

export const getBookings = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const res = await fetch(`${process.env.BACKEND_API_URL}/api/bookings`, {
    headers: {
      "content-type": "application/json",
      cookie: `accessToken=${accessToken}`,
    },
  });

  const result = await res.json();
//   console.log(result.data[0].slot, "res");
  return result.data;
};
