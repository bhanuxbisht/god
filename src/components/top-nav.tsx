import Link from "next/link";

export function TopNav() {
  return (
    <header className="top-nav">
      <Link className="brand" href="/">
        Shrimad Seva
      </Link>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/scripture/gita">Bhagavad Gita</Link>
        <Link href="/scripture/hanuman-chalisa">Hanuman Chalisa</Link>
        <Link href="/chat">Krishna Chat</Link>
      </nav>
    </header>
  );
}
