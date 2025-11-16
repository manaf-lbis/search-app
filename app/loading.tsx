export default function Loading() {
  return (
    <main className="min-h-screen bg-background">
      <div className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto px-4 sm:px-6 py-4">
          <div className="space-y-4">
            <div>
              <div className="h-8 bg-muted rounded-lg w-40 animate-pulse"></div>
              <div className="h-4 bg-muted rounded-lg w-60 mt-2 animate-pulse"></div>
            </div>
            
            <div className="w-full">
              <div className="h-10 bg-muted rounded-lg animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto px-4 sm:px-6 py-6">
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="h-24 bg-muted rounded-lg animate-pulse"></div>
          ))}
        </div>
      </div>
    </main>
  );
}
