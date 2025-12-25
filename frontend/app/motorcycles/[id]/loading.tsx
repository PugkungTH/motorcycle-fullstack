export default function Loading() {
  return (
    <main className="page">
      <div className="max-w-4xl mx-auto animate-pulse">
        <div className="skeleton h-72 rounded-lg mb-4"></div>
        <div className="skeleton h-6 w-1/3 rounded mb-3"></div>
        <div className="grid grid-cols-2 gap-3">
          <div className="skeleton h-4 rounded"></div>
          <div className="skeleton h-4 rounded"></div>
          <div className="skeleton h-4 rounded"></div>
          <div className="skeleton h-4 rounded"></div>
        </div>
      </div>
    </main>
  );
}
