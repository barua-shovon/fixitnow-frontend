import { cookies } from "next/headers";

export const getTechnicianBookings = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/bookings`,
    {
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
    },
  );

  const result = await res.json();

  if (!res.ok || !result.success) {
    throw new Error(result.message ?? "Failed to load bookings");
  }

  console.log(result, "booking");
  return result.data;
};
