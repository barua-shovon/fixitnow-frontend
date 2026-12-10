export const getTechnician = async (id: string) => {
 

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/technician/${id}`,
  );

  const result = await res.json();
  const availability = result.data.availabilities
  console.log(result.data.availabilities, 'result');

  return {result, availability};
};
