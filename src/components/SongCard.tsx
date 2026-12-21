import { Play } from "lucide-react";
import type { Song } from "@/data/mockSongs";

interface SongCardProps {
  song: Song;
  onPlay?: (song: Song) => void;
}

export default function SongCard({ song, onPlay }: SongCardProps) {
  return (
    <div
      onClick={() => onPlay?.(song)}
      className="group bg-[#141414] hover:bg-[#191919] border border-white/5 rounded-xl p-3.5 transition-colors cursor-pointer"
    >
      <div className="relative aspect-square mb-3 overflow-hidden rounded-lg bg-zinc-900">
        <img
          src={song.coverUrl}
          alt={song.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          aria-label={`Play ${song.title}`}
          className="absolute bottom-2 right-2 w-10 h-10 rounded-full bg-[#10b981] text-black flex items-center justify-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all shadow-lg"
        >
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </button>
      </div>
      <h3 className="text-sm font-semibold text-zinc-100 truncate">
        {song.title}
      </h3>
      <p className="text-xs text-zinc-400 truncate mt-0.5">{song.artist}</p>
    </div>
  );
}
