import { cookies } from "next/headers";

export const getMyAvailability = async () => {
  const cookiesStore = await cookies();
  const accessToken = cookiesStore.get("accessToken")?.value;

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/availability`,
    {
      headers: {
        cookie: `accessToken=${accessToken}`,
      },
    },
  );

  const result = await res.json();

  return result.data;
};
