export interface Song {
  id: string;
  title: string;
  artist: string;
  duration: number;
  coverUrl: string;
  audioUrl: string;
}

interface AudiusTrack {
  id: string;
  title: string;
  duration: number;
  user: {
    name: string;
  };
  artwork?: {
    "480x480"?: string;
    "150x150"?: string;
  };
}

const BASE_URL = "https://discoveryprovider.audius.co/v1";
const APP_NAME = "STREAMIFY";

function mapTrack(track: AudiusTrack): Song {
  return {
    id: track.id,
    title: track.title,
    artist: track.user.name,
    duration: track.duration,
    coverUrl:
      track.artwork?.["480x480"] ||
      track.artwork?.["150x150"] ||
      "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=400&h=400&fit=crop",
    audioUrl: `${BASE_URL}/tracks/${track.id}/stream?app_name=${APP_NAME}`,
  };
}

export async function fetchTrendingSongs(limit = 12): Promise<Song[]> {
  const res = await fetch(
    `${BASE_URL}/tracks/trending?app_name=${APP_NAME}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch trending tracks");

  const json: { data: AudiusTrack[] } = await res.json();
  return json.data.map(mapTrack);
}

export async function searchSongs(query: string, limit = 18): Promise<Song[]> {
  if (!query.trim()) return [];

  const res = await fetch(
    `${BASE_URL}/tracks/search?query=${encodeURIComponent(query)}&app_name=${APP_NAME}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to search tracks");

  const json: { data: AudiusTrack[] } = await res.json();
  return json.data.map(mapTrack);
}
