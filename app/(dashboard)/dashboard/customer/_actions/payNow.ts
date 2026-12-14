"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const payNow = async (bookingId: string) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/payment/checkout`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify({ bookingId }),
    },
  );

  const result = await res.json();
  if (result && result.data) {
    redirect(result.data);
  }
  console.log(result, "pay");
};
