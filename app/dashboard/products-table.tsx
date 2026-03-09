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
        await createProduct({ 
          ...form, 
          categoryId: 1, 
          images: ["https://i.imgur.com/cHddUCu.jpeg"] 
        });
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
    <div className="bg-white rounded-xl shadow p-4 md:p-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl font-bold text-zinc-800">Recent Products</h2>
        <button
          onClick={openCreate}
          className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          + Add Product
        </button>
      </div>

      {/* MOBILE VIEW: Card List (Hidden on Tablet/Desktop) */}
      <div className="grid grid-cols-1 gap-4 md:hidden">
        {products.slice(0, 10).map((p: any) => (
          <div key={p.id} className="border rounded-lg p-4 bg-zinc-50 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-xs font-semibold uppercase text-zinc-500">{p.category?.name || "No Category"}</p>
                <h3 className="font-bold text-zinc-900">{p.title}</h3>
              </div>
              <span className="font-bold text-blue-600">${p.price}</span>
            </div>
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => openEdit(p)}
                className="flex-1 bg-yellow-500 text-white py-2 rounded text-xs font-semibold"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="flex-1 bg-red-500 text-white py-2 rounded text-xs font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP VIEW: Table (Hidden on Mobile) */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-zinc-500 text-sm">
              <th className="pb-4 font-medium">Name</th>
              <th className="pb-4 font-medium">Price</th>
              <th className="pb-4 font-medium">Category</th>
              <th className="pb-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {products.slice(0, 10).map((p: any) => (
              <tr key={p.id} className="hover:bg-zinc-50 transition-colors">
                <td className="py-4 text-sm font-medium text-zinc-900">{p.title}</td>
                <td className="py-4 text-sm text-zinc-600">${p.price}</td>
                <td className="py-4 text-sm text-zinc-600">
                  <span className="bg-zinc-100 px-2 py-1 rounded text-xs">
                    {p.category?.name}
                  </span>
                </td>
                <td className="py-4 text-right">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => openEdit(p)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded text-xs font-medium"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded text-xs font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL FORM */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
            <h3 className="text-xl font-bold mb-6 text-zinc-900">
              {editProduct ? "Edit Product" : "Create New Product"}
            </h3>
            <div className="space-y-4">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Name</label>
                <input
                  className="border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="e.g. Wireless Headphones"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Price (USD)</label>
                <input
                  className="border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="0.00"
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Description</label>
                <textarea
                  className="border border-zinc-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  placeholder="Enter details..."
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                />
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-lg shadow-blue-200"
              >
                {loading ? "Saving..." : "Save Product"}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="flex-1 bg-zinc-100 text-zinc-600 px-6 py-3 rounded-xl font-bold hover:bg-zinc-200 transition-all"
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