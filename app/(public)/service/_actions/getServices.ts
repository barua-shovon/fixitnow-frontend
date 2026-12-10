import { cacheLife, cacheTag } from "next/cache";

export const getServices = async ({
  query,
}: {
  query?: { [key: string]: string | string[] | undefined };
}) => {
  "use cache";
  cacheLife("hours"); // how long to keep it
  cacheTag("services");

  // console.log(search, 'search')
  // const searchTerm = `${search?.search? `search=${search.search}` : ""}`;
  // console.log(searchTerm, 'sha')

  const allowedList = ["search", "category", "minPrice", "maxPrice"];
  const params = new URLSearchParams();

  // if (query && query.search) {
  //   params.set("search", query.search as string);
  // }

  // if(query && allowedList.map())
  for (const key of allowedList) {
    if (query && query[key]) {
      params.set(`${key}`, query[key] as string);
    }
  }

  console.log(params.toString(), "params");

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/services?${params.toString()}`,
  );

  const result = await res.json();

  return result;
};
