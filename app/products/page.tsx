import { getProductsFiltered, getCategories } from "@/lib/api";
import ProductCard from "@/components/i-tech-card/product-card";
import Link from "next/link";

type SearchParams = {
  page?: string;
  categoryId?: string;
  price?: string;
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const LIMIT = 8;
  const page = Number(searchParams.page || 0);
  const categoryId = searchParams.categoryId || "";
  const price = searchParams.price || "";

  const [allProducts, products, categories] = await Promise.all([
    getProductsFiltered(0, 999, categoryId, price),
    getProductsFiltered(page * LIMIT, LIMIT, categoryId, price),
    getCategories(),
  ]);

  const totalPages = Math.ceil(allProducts.length / LIMIT);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Header */}
      <h1 className="text-2xl sm:text-3xl font-bold mb-6">All Products</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <form method="GET" className="flex flex-wrap gap-3 w-full sm:w-auto">
          <input type="hidden" name="page" value="0" />

          <select
            name="categoryId"
            defaultValue={categoryId}
            className="border rounded-lg px-3 py-2 text-sm bg-white shadow-sm w-full sm:w-auto"
          >
            <option value="">All Categories</option>
            {categories.map((c: any) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            name="price"
            defaultValue={price}
            className="border rounded-lg px-3 py-2 text-sm bg-white shadow-sm w-full sm:w-auto"
          >
            <option value="">All Prices</option>
            <option value="asc">Price: Low to High</option>
            <option value="desc">Price: High to Low</option>
          </select>

          <button
            type="submit"
            className="bg-teal-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-teal-700 w-full sm:w-auto"
          >
            Apply Filters
          </button>

          {(categoryId || price) && (
            <Link
              href="/products"
              className="border rounded-lg px-3 py-2 text-sm bg-white shadow-sm text-red-500 hover:bg-red-50 text-center"
            >
              Clear ✕
            </Link>
          )}
        </form>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
        {products.map((product: any) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
      
      {products.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-zinc-400">
          <p className="text-5xl mb-4">🛍️</p>
          <p className="text-lg font-medium">No products found</p>
          <Link
            href="/products"
            className="mt-4 text-teal-600 hover:underline text-sm"
          >
            Clear filters
          </Link>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 flex-wrap mt-6">
          {page > 0 && (
            <Link
              href={`/products?page=${page - 1}&categoryId=${categoryId}&price=${price}`}
              className="px-3 py-2 rounded-lg border text-sm hover:bg-zinc-100"
            >
              ← Previous
            </Link>
          )}

          <div className="flex gap-1 flex-wrap justify-center">
            {Array.from({ length: totalPages }, (_, i) => (
              <Link
                key={i}
                href={`/products?page=${i}&categoryId=${categoryId}&price=${price}`}
                className={`px-3 py-2 rounded-lg border text-sm ${
                  page === i
                    ? "bg-teal-600 text-white border-teal-600"
                    : "hover:bg-zinc-100"
                }`}
              >
                {i + 1}
              </Link>
            ))}
          </div>

          {page < totalPages - 1 && (
            <Link
              href={`/products?page=${page + 1}&categoryId=${categoryId}&price=${price}`}
              className="px-3 py-2 rounded-lg border text-sm hover:bg-zinc-100"
            >
              Next →
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
