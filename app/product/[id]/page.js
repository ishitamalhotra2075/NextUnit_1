// export default async function ProductPage({ params }) {
//   const { id } = await params;

//   return (
//     <>
//       <h1>Product Page</h1>
//       <p>Product ID: {id}</p>
//     </>
//   );
// }


import { notFound } from "next/navigation";

export default async function ProductPage({ params }) {
  const { id } = await params;

  // Only product 10 exists
  if (id !== "10") {
    notFound();
  }

  return (
    <>
      <h1>Product Page</h1>
      <p>Product ID: {id}</p>
    </>
  );
}