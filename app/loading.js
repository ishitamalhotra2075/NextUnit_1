export default function Loading() {
  return <h1>Loading...</h1>;
}

// 📄 src/app/courses/loading.js
// export default function Loading() {
//   return (
//     <div className="p-8 space-y-4">
//       <div className="h-8 w-48 bg-gray-200 rounded animate-pulse" />
//       {[1, 2, 3, 4].map((i) => (
//         <div key={i} className="border rounded-xl p-4 animate-pulse">
//           <div className="h-5 w-2/3 bg-gray-200 rounded mb-2" />
//           <div className="h-4 w-1/3 bg-gray-200 rounded" />
//         </div>
//       ))}
//       <span className="sr-only">Loading courses…</span>
//     </div>
//   );
// }