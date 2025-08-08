async function getUser(id: string) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
  return res.json();
}

export default async function UserPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
    const user = await getUser(id);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">{user.id}</h1>
      <p><strong>userod:</strong> {user.userId}</p>
      <p><strong>title:</strong> {user.title ?? "нет данных"}</p>
      <p><strong>body:</strong> {user.body}</p>
    </div>
  );
}
