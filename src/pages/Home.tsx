import SongCard from "@/components/SongCard";
import { mockSongs } from "@/data/mockSongs";

export default function Home() {
  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-2xl font-bold tracking-tight mb-4">Trending Now</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {mockSongs.map((song) => (
            <SongCard key={song.id} song={song} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-bold tracking-tight mb-4">
          Recently Played
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {[...mockSongs].reverse().map((song) => (
            <SongCard key={`recent-${song.id}`} song={song} />
          ))}
        </div>
      </section>
    </div>
  );
}
