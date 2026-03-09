import { getUser } from "@/lib/api";

export default async function UserDetail({
  params,
}: {
  params: Promise<{ userId: string }>;
}) {
  const { userId } = await params;
  const user = await getUser(userId);
  return (
    <div className="p-10">
      <img
        src={user.avatar}
        className="w-40 rounded-full"
      />
      <h1 className="text-2xl font-bold">
        {user.name}
      </h1>
      <p>{user.email}</p>
      <p>{user.address}</p>
    </div>
  );
}