export default function Loading() {
  return (
    <main className="page">
      <div className="container">
        <div className="animate-pulse">
          <div className="skeleton h-8 w-1/3 mb-6"></div>
          <div className="grid-cards">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="card">
                <div className="skeleton h-40 mb-4"></div>
                <div className="skeleton h-4 mb-2 w-3/4"></div>
                <div className="skeleton h-3 w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
