import Link from "next/link";
import { getProduct } from "@/lib/api";

export default async function ProductDetail({ params }: any) {
  const { productId } = await params;

  let product = null;

  try {
    product = await getProduct(productId);
  } catch (error) {
    return (
      <div className="p-10">
        <Link href="/products" className="text-blue-600 underline">
          ← Back to Products
        </Link>

        <h1 className="text-red-500 mt-5 text-xl">
          Product not found
        </h1>
      </div>
    );
  }

  return (
    <div className="p-10">
      <Link href="/products" className="text-blue-600 underline">
        ← Back to Products
      </Link>

      <img src={product.images?.[0]} className="w-80 mt-4" />

      <h1 className="text-2xl font-bold mt-4">{product.title}</h1>
      <p>{product.description}</p>
      <p className="text-green-600">${product.price}</p>
      <p>Category: {product.category?.name}</p>
    </div>
  );
}