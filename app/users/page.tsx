import Link from "next/link";
import { getUsers } from "@/lib/api";

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950">

      <div className="px-6 pt-12 pb-8 max-w-7xl mx-auto">
        <div className="flex items-end justify-between border-b border-slate-200 dark:border-gray-800 pb-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-blue-500 dark:text-blue-400 mb-2">
              Directory
            </p>
            <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              All Users
            </h1>
          </div>
          <span className="text-sm text-slate-400 dark:text-gray-500 font-medium mb-1">
            {users.length} members
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="px-6 pb-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {users.map((user: any, i: number) => (
            <Link
              key={user.id}
              href={`/users/${user.id}`}
              className="group block"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <div className="relative bg-white dark:bg-gray-900 rounded-2xl border border-slate-100 dark:border-gray-800 p-5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/60 dark:hover:shadow-black/40 hover:-translate-y-1 hover:border-blue-100 dark:hover:border-blue-900 overflow-hidden">
              
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-blue-500 to-indigo-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-2xl" />

                <div className="relative w-fit mb-4">
                  <img
                    src={user.avatar}
                    alt={`${user.name}'s avatar`}
                    className="w-16 h-16 rounded-2xl object-cover ring-2 ring-slate-100 dark:ring-gray-800 group-hover:ring-blue-100 dark:group-hover:ring-blue-900 transition-all duration-300"
                  />
                  <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-400 border-2 border-white dark:border-gray-900 rounded-full" />
                </div>

                {/* User info */}
                <div className="space-y-1">
                  <p className="font-bold text-slate-900 dark:text-white text-base leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
                    {user.name}
                  </p>
                  <p className="text-sm text-slate-400 dark:text-gray-500 truncate font-medium">
                    {user.email}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-slate-300 dark:text-gray-600 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors duration-200">
                  <span>View profile</span>
                  <svg
                    className="w-3 h-3 translate-x-0 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}