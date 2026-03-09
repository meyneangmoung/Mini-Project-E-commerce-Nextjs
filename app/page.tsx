import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Hero Section */}
      <section className="w-full bg-gradient-to-br from-teal-600 to-blue-400 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col items-center text-center gap-6">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-tight max-w-3xl">
            Shop Products You'll Love
          </h1>
          <p className="text-blue-100 text-base sm:text-lg max-w-xl px-2">
            Find It. Love It. Buy It.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full sm:w-auto">
            <Link
              href="/products"
              className="bg-white text-teal-600 font-semibold px-8 py-3 rounded-full hover:bg-blue-50 transition text-center"
            >
              Shop Now
            </Link>
            <Link
              href="/dashboard"
              className="border border-white text-white font-semibold px-8 py-3 rounded-full hover:bg-white/10 transition text-center"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-8 sm:mb-12 text-zinc-800">
          Why Shop With Us?
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl shadow p-4 sm:p-6 flex flex-col items-center text-center gap-2 sm:gap-3 hover:shadow-md transition"
            >
              <span className="text-3xl sm:text-4xl">{f.icon}</span>
              <h3 className="font-semibold text-zinc-800 text-sm sm:text-base">
                {f.title}
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="bg-white py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-800 mb-1">
            Shop by Category
          </h2>
          <p className="text-zinc-500 text-sm mb-8">
            Find exactly what you're looking for
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {categories.map((c) => (
              <Link
                key={c.label}
                href={`/products?categoryId=${c.id}`}
                className="flex flex-col items-center gap-2 bg-zinc-50 hover:bg-teal-50 border hover:border-teal-200 rounded-xl p-3 sm:p-4 transition group"
              >
                <span className="text-2xl sm:text-3xl">{c.icon}</span>
                <span className="text-xs sm:text-sm font-medium text-zinc-700 group-hover:text-teal-600 text-center">
                  {c.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="bg-gradient-to-r from-teal-600 to-blue-400 rounded-2xl sm:rounded-3xl p-8 sm:p-12 flex flex-col items-center text-center text-white gap-4 sm:gap-6">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Ready to Start Shopping?
          </h2>
          <p className="text-blue-100 text-sm sm:text-base max-w-md">
            Explore hundreds of products and find the best deals today.
          </p>
          <Link
            href="/products"
            className="bg-white text-teal-600 font-semibold px-6 sm:px-8 py-3 rounded-full hover:bg-blue-50 transition"
          >
            Browse All Products →
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
          <span className="text-xl font-black tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
            MMN<span className="text-blue-600 dark:text-blue-400">.Dev</span>
          </span>{" "}
          <p className="text-xs sm:text-sm">
            © 2025 MMN.Dev Store. All rights reserved.
          </p>
          <div className="flex gap-4 sm:gap-6">
            <Link href="/products" className="hover:text-teal-600">
              Products
            </Link>
            <Link href="/users" className="hover:text-teal-600">
              Users
            </Link>
            <Link href="/dashboard" className="hover:text-teal-600">
              Dashboard
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  { icon: "🚚", title: "Free Shipping", desc: "On all orders over $50" },
  { icon: "🔒", title: "Secure Payment", desc: "100% secure transactions" },
  { icon: "↩️", title: "Easy Returns", desc: "30-day return policy" },
  { icon: "💬", title: "24/7 Support", desc: "Always here to help you" },
];

const categories = [
  { id: 1, icon: "👗", label: "Clothes" },
  { id: 2, icon: "📱", label: "Electronics" },
  { id: 3, icon: "🪑", label: "Furniture" },
  { id: 4, icon: "👟", label: "Shoes" },
  { id: 5, icon: "💄", label: "Beauty" },
  { id: 6, icon: "🎮", label: "Gaming" },
];
