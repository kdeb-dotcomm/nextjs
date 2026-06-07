import Link from "next/link"

const userdetail = () => {
  return (
    <div>
      <h1>User Detail</h1>
      <p>This is the detail page for a specific user.</p>
      <ul className="mt-10">
        <li><Link href="/Dashboard/Users/1">User 1</Link></li>
        <li><Link href="/Dashboard/Users/2">User 2</Link></li>
        <li><Link href="/Dashboard/Users/3">User 3</Link></li>
        <li><Link href="/Dashboard/Users/4">User 4</Link></li>

      </ul>
    </div>
  )
}

export default userdetail
