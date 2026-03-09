const baseApi =
  process.env.NEXT_PUBLIC_API_URL || "https://api.escuelajs.co";

// Helper function to handle API response
async function handleResponse(res: Response) {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API Error: ${res.status} ${res.statusText} - ${text}`);
  }
  return res.json();
}

export async function getProducts() {
  const res = await fetch(`${baseApi}/api/v1/products`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function getProduct(id: string) {
  const res = await fetch(`${baseApi}/api/v1/products/${id}`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function getUsers() {
  const res = await fetch(`${baseApi}/api/v1/users`, {
    cache: "no-store",
  });

  return handleResponse(res);
}

export async function getUser(id: string) {
  if (!id) {
    throw new Error("User ID is required");
  }

  const res = await fetch(`${baseApi}/api/v1/users/${id}`, {
    cache: "no-store",
  });

  return handleResponse(res);
}
export async function createProduct(data: any) {
  const res = await fetch(`${baseApi}/api/v1/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function updateProduct(id: string, data: any) {
  const res = await fetch(`${baseApi}/api/v1/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
}

export async function deleteProduct(id: string) {
  const res = await fetch(`${baseApi}/api/v1/products/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
}
export async function getCategories() {
  const res = await fetch(`${baseApi}/api/v1/categories`, {
    cache: "no-store",
  });
  return handleResponse(res);
}

export async function getProductsFiltered(
  offset: number = 0,
  limit: number = 10,
  categoryId?: string,
  price?: string
)
 {
  let url = `${baseApi}/api/v1/products?offset=${offset}&limit=${limit}`;
  if (categoryId) url += `&categoryId=${categoryId}`;
  if (price) url += `&price=${price}`;
  const res = await fetch(url, { cache: "no-store" });
  return handleResponse(res);
}