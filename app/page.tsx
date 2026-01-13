import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Gift Guide</h1>
      <Link href="/account">Dashboard</Link>
      <button>sign in</button>
      <button>sign up</button>
    </div>
  );
}
