import { NavLink, Outlet } from "react-router-dom";
import {
  Home,
  Search,
  Compass,
  Library,
  Radio,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";

const navItems = [
  { to: "/", label: "Home", icon: Home },
  { to: "/search", label: "Search", icon: Search },
  { to: "/explore", label: "Explore", icon: Compass },
  { to: "/library", label: "Your Library", icon: Library },
  { to: "/rooms", label: "Listening Rooms", icon: Radio },
];

export default function AppLayout() {
  return (
    <div className="flex flex-col h-screen bg-[#0d0d0d] text-zinc-100">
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
        <div className="w-1/4 flex items-center gap-3">
          <div className="w-12 h-12 rounded-md bg-zinc-800 shrink-0" />
          <div className="truncate">
            <p className="text-sm font-medium truncate">No Track Playing</p>
            <p className="text-xs text-zinc-400 truncate">Select a song</p>
          </div>
        </div>

        <div className="w-2/4 flex flex-col items-center gap-2 max-w-xl">
          <div className="flex items-center gap-5">
            <button className="text-zinc-400 hover:text-white">
              <SkipBack className="w-5 h-5" />
            </button>
            <button className="w-9 h-9 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition">
              <Play className="w-4 h-4 fill-current ml-0.5" />
            </button>
            <button className="text-zinc-400 hover:text-white">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
          <div className="w-full flex items-center gap-2 text-xs text-zinc-400">
            <span>0:00</span>
            <Slider defaultValue={[0]} max={100} step={1} className="w-full" />
            <span>0:00</span>
          </div>
        </div>

        <div className="w-1/4 flex items-center justify-end gap-2">
          <Volume2 className="w-4 h-4 text-zinc-400" />
          <Slider defaultValue={[75]} max={100} step={1} className="w-24" />
        </div>
      </footer>
    </div>
  );
}
