import { getProducts, getUsers } from "@/lib/api";
import ProductsTable from "./products-table";

export default async function DashboardPage() {
  const products = await getProducts();
  const users = await getUsers();

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Products" value={products.length} color="bg-blue-500" />
        <StatCard title="Total Users" value={users.length} color="bg-green-500" />
        <StatCard title="Orders" value={0} color="bg-yellow-500" />
        <StatCard title="Revenue" value="$0" color="bg-purple-500" />
      </div>
    {/* Client crud */}
      <ProductsTable products={products} />
    </div>
  );
}

function StatCard({ title, value, color }: { title: string; value: number | string; color: string }) {
  return (
    <div className={`${color} text-white rounded-xl p-6 shadow`}>
      <p className="text-sm opacity-80">{title}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}