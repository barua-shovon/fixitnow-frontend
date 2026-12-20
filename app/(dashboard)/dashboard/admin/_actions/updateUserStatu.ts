"use server";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export const updateUserStatus = async (
  userId: string,
  activeStatus: "ACTIVE" | "BLOCKED",
) => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;
  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/admin/users/${userId}`,
    {
      method: "PATCH",
      headers: {
        "content-type": "application/json",
        cookie: `accessToken=${accessToken}`,
      },
      body: JSON.stringify({ activeStatus }),
    },
  );

  const result = await res.json();
  if (result.success) {
    revalidatePath("/dashboard/admin/users");
  }

  return result;
};
