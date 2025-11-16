'use client';

interface ResultsHeaderProps {
  searchQuery: string;
  totalResults: number;
  totalAvailable: number;
  exactMatches: number;
  relatedMatches: number;
}

export default function ResultsHeader({
  searchQuery,
  totalResults,
  totalAvailable,
  exactMatches,
  relatedMatches,
}: ResultsHeaderProps) {
  if (!searchQuery) {
    return (
      <div className="mb-4 py-3">
        <p className="text-xs sm:text-sm text-muted-foreground">
          Showing all <span className="font-semibold text-foreground">{totalAvailable}</span> voters
        </p>
      </div>
    );
  }

  return (
    <div className="mb-4 space-y-3 py-3">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Found <span className="font-semibold text-foreground">{totalResults}</span> result{totalResults !== 1 ? 's' : ''} from {totalAvailable} voters
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {exactMatches > 0 && (
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-accent/10 border border-accent/30 rounded-full hover:bg-accent/20 transition-colors">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              <span className="text-xs font-medium text-accent">
                {exactMatches} exact
              </span>
            </div>
          )}
          {relatedMatches > 0 && (
            <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-muted-foreground/10 border border-muted-foreground/20 rounded-full hover:bg-muted-foreground/20 transition-colors">
              <span className="w-2 h-2 rounded-full bg-muted-foreground"></span>
              <span className="text-xs font-medium text-muted-foreground">
                {relatedMatches} related
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
