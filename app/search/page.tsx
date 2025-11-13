import SearchPageContent from "./SearchPageContent";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    mode?: string;
    img?: string;
  }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params?.q ?? "";
  const modeParam: "quick" | "smart" = params?.mode === "smart" ? "smart" : "quick";
  const imageKey = params?.img ?? "";

  return (
    <SearchPageContent 
      query={query}
      mode={modeParam}
      imageKey={imageKey}
    />
  );
}
