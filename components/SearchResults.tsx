export type SearchResultsProps = {
  count: number;
};

export function SearchResults({ count }: SearchResultsProps) {
  return (
    <div className="search-results-info">
      <p className="text-muted-foreground text-sm">
        {count} products
      </p>
    </div>
  );
}

