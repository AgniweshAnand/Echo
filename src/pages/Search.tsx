import { useState, type FormEvent } from "react";
import { Search as SearchIcon } from "lucide-react";
import SongCard from "@/components/SongCard";
import { searchSongs, type Song } from "@/services/audiusApi";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const tracks = await searchSongs(query);
      setResults(tracks);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSearch} className="relative max-w-md">
        <SearchIcon className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs or artists..."
          className="w-full bg-[#141414] border border-white/10 rounded-full pl-10 pr-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
        />
      </form>

      {loading && <p className="text-sm text-zinc-400">Searching...</p>}

      {!loading && searched && results.length === 0 && (
        <p className="text-sm text-zinc-400">No tracks found for "{query}".</p>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {results.map((song) => (
            <SongCard key={song.id} song={song} queue={results} />
          ))}
        </div>
      )}
    </div>
  );
}
