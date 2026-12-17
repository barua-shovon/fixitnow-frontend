"use server";
import { availability } from "@/lib/type";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const createdSlot = async (
  prevState: availability | null,
  formData: FormData,
) => {
  const payload = {
    date: formData.get("date"),
    startTime: formData.get("startTime"),
    endTime: formData.get("endTime"),
  };

  console.log(formData, "hel");

  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/availability`,
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify(payload),
    },
  );

  const result = await res.json();
  revalidatePath("/dashboard/technician/availability");
  return result;
};
