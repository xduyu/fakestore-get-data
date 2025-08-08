import Link from 'next/link'

async function getUsers() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts");
  return res.json();
}

export type User = {
    userId: number,
    id: number,
    title: string,
    body: string
}

export default async function Page() {
    const users = await getUsers()
    console.log(users)
  return (
    <div>
        {users?.map((el: User) => {
            return (
                <li key={el.id}>
                    <Link href={`/users/${el.id}`}>{el.title} | {el.body}</Link>
                </li>
            )
        })}
    </div>
  )
}
