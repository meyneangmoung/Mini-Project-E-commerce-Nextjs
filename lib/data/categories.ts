const baseApi = process.env.NEXT_PUBLIC_API_URL;

// export async  function getCategories(){
//     const res = await fetch(`${baseApi}/api/v1/categories`);
//     return await res.json()
// }
export async function getCategories(apiUrl?: string) {
  try {
    const url = apiUrl || process.env.NEXT_PUBLIC_API_URL;
    const res = await fetch(`${url}/api/v1/categories`);
    if (!res.ok) throw new Error("Failed to fetch categories");
    return await res.json();
  } catch (error) {
    console.error(error);
    return [];
  }
}