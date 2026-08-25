import Link from "next/link";

export default function About() {
  return (
    <>
    <h1>About Page </h1>
      <p>This page is a React component — rendered by the server.</p>
      <Link href ="/">Home</Link>
      </>
  );
}