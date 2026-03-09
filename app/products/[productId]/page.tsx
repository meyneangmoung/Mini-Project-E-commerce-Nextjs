import { getProduct } from "@/lib/api";

export default async function ProductDetail({ params }: any) {
  const product = await getProduct(params.productId);

  return (
    <div className="p-10">
      <img src={product.images[0]} className="w-80" />

      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p>{product.description}</p>
      <p className="text-green-600">${product.price}</p>
    </div>
  );
}