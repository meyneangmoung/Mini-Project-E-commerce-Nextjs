"use client";

import { useState } from "react";
import { createProduct, updateProduct, deleteProduct } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function ProductsTable({ products }: { products: any[] }) {
  const router = useRouter();
  const [showForm, setShowForm] = useState(false);
  const [editProduct, setEditProduct] = useState<any>(null);
  const [form, setForm] = useState({ title: "", price: "", description: "" });
  const [loading, setLoading] = useState(false);

  const openCreate = () => {
    setEditProduct(null);
    setForm({ title: "", price: "", description: "" });
    setShowForm(true);
  };

  const openEdit = (p: any) => {
    setEditProduct(p);
    setForm({ title: p.title, price: p.price, description: p.description });
    setShowForm(true);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      if (editProduct) {
        await updateProduct(editProduct.id, form);
      } else {
        await createProduct({ ...form, categoryId: 1, images: ["https://i.imgur.com/cHddUCu.jpeg"] });
      }
      setShowForm(false);
      router.refresh();
    } catch (e) {
      alert("Something went wrong");
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this product?")) return;
    try {
      await deleteProduct(id);
      router.refresh();
    } catch (e) {
      alert("Delete failed");
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-6">

      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Recent Products</h2>
        <button
          onClick={openCreate}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600"
        >
          + Add Product
        </button>
      </div>


      <table className="w-full text-left">
        <thead>
          <tr className="border-b text-zinc-500 text-sm">
            <th className="pb-3">Name</th>
            <th className="pb-3">Price</th>
            <th className="pb-3">Category</th>
            <th className="pb-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.slice(0, 10).map((p: any) => (
            <tr key={p.id} className="border-b last:border-0 text-sm">
              <td className="py-3">{p.title}</td>
              <td className="py-3">${p.price}</td>
              <td className="py-3">{p.category?.name}</td>
              <td className="py-3 flex gap-2">
                <button
                  onClick={() => openEdit(p)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded text-xs hover:bg-yellow-500"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded text-xs hover:bg-red-600"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-8 w-full max-w-md shadow-xl">
            <h3 className="text-lg font-semibold mb-4">
              {editProduct ? "Edit Product" : "Create Product"}
            </h3>
            <div className="flex flex-col gap-3">
              <input
                className="border rounded-lg px-3 py-2 text-sm"
                placeholder="Product name"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
              <input
                className="border rounded-lg px-3 py-2 text-sm"
                placeholder="Price"
                type="number"
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
              />
              <textarea
                className="border rounded-lg px-3 py-2 text-sm"
                placeholder="Description"
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 disabled:opacity-50"
              >
                {loading ? "Saving..." : "Save"}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="bg-zinc-200 px-4 py-2 rounded-lg text-sm hover:bg-zinc-300"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 