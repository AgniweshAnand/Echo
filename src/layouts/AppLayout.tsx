import { useEffect, useRef, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  Search,
  Compass,
  Library,
  Radio,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { usePlayerStore } from "@/store/usePlayerStore";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/search", label: "Search", icon: Search },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/library", label: "Your Library", icon: Library },
  { to: "/rooms", label: "Listening Rooms", icon: Radio },
];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export default function AppLayout() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { currentSong, isPlaying, togglePlay, setIsPlaying, playNext, playPrevious } =
    usePlayerStore();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(75);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    audio.src = currentSong.audioUrl;
    audio.play().catch(() => setIsPlaying(false));
  }, [currentSong, setIsPlaying]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !currentSong) return;

    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong, setIsPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const handleSeek = (value: number | readonly number[]) => {
    const newTime = typeof value === "number" ? value : value[0];
    if (audioRef.current) {
      audioRef.current.currentTime = newTime;
    }
    setCurrentTime(newTime);
  };

  const handleVolumeChange = (value: number | readonly number[]) => {
    const newVolume = typeof value === "number" ? value : value[0];
    setVolume(newVolume);
  };

  return (
    <div className="flex flex-col h-screen bg-[#0d0d0d] text-zinc-100">
      <audio
        ref={audioRef}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={playNext}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Fixed Left Sidebar */}
        <aside className="w-60 border-r border-white/10 p-4 flex flex-col gap-6 shrink-0">
          <div className="text-xl font-bold tracking-tight px-3">STREAMIFY</div>
          <nav className="flex flex-col gap-1">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-zinc-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>

      {/* Fixed Bottom Music Player */}
      <footer className="h-20 border-t border-white/10 bg-[#141414] px-6 flex items-center justify-between shrink-0">
        <div className="w-1/4 flex items-center gap-3 min-w-0">
          {currentSong ? (
            <img
              src={currentSong.coverUrl}
              alt={currentSong.title}
              className="w-12 h-12 rounded-md object-cover shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-md bg-zinc-800 shrink-0" />
          )}
          <div className="truncate">
            <p className="text-sm font-medium truncate">
              {currentSong?.title ?? "No Track Playing"}
            </p>
            <p className="text-xs text-zinc-400 truncate">
              {currentSong?.artist ?? "Select a song"}
            </p>
          </div>
        </div>

        <div className="w-2/4 flex flex-col items-center gap-2 max-w-xl">
          <div className="flex items-center gap-5">
            <button
              onClick={playPrevious}
              disabled={!currentSong}
              className="text-zinc-400 hover:text-white disabled:opacity-40"
            >
              <SkipBack className="w-5 h-5" />
            </button>
            <button
              onClick={togglePlay}
              disabled={!currentSong}
              className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition disabled:opacity-40"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>
            <button
              onClick={playNext}
              disabled={!currentSong}
              className="text-zinc-400 hover:text-white disabled:opacity-40"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          <div className="w-full flex items-center gap-2 text-xs text-zinc-400">
            <span className="w-9 text-right">{formatTime(currentTime)}</span>
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={1}
              onValueChange={handleSeek}
              disabled={!currentSong}
              className="w-full"
            />
            <span className="w-9">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="w-1/4 flex items-center justify-end gap-2">
          <Volume2 className="w-4 h-4 text-zinc-400" />
          <Slider
            value={[volume]}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="w-24"
          />
        </div>
      </footer>
    </div>
  );
}
