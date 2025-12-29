import { useEffect, useRef, useState } from "react";
import type { ITunesTrack } from "./types";
import { searchMusic } from "./api";
import SearchBar from "./components/SearchBar";
import TrackCard from "./components/TrackCard";
import BottomPlayer from "./components/BottomPlayer";

function App() {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [tracks, setTracks] = useState<ITunesTrack[]>([]);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [currentTrack, setCurrentTrack] = useState<ITunesTrack | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.5);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastVolumeRef = useRef<number>(1);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    if (!searchTerm.trim()) {
      setTracks([]);
      setIsLoading(false);
      return;
    }
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const data = await searchMusic(searchTerm, signal);
        setTracks(data.results);
      } catch (error) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.log("Error: ", error.message);
        }
      } finally {
        if (!signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      controller.abort();
    };
  }, [searchTerm]);

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume;
  }, [volume]);

  const handlePlayPause = (track: ITunesTrack) => {
    if (currentTrack?.trackId === track.trackId) {
      if (isPlaying) {
        audioRef.current?.pause();
        setIsPlaying(false);
      } else {
        audioRef.current?.play();
        setIsPlaying(true);
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }

      const newAudio = new Audio(track.previewUrl);
      newAudio.volume = volume;
      newAudio.onended = () => {
        setIsPlaying(false);
      };
      newAudio.onloadedmetadata = () => {
        setDuration(newAudio.duration);
      };
      newAudio.ontimeupdate = () => {
        setCurrentTime(newAudio.currentTime);
      };
      newAudio.play();
      audioRef.current = newAudio;

      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const handleSeek = (amount: number) => {
    if (audioRef.current) audioRef.current.currentTime = amount;
  };

  const handleVolumeToggle = () => {
    if (volume > 0) {
      lastVolumeRef.current = volume;
      setVolume(0);
    } else if (volume === 0) {
      setVolume(lastVolumeRef.current);
    }
  };

  return (
    <div className="h-screen bg-[#121212] text-white overflow-hidden flex flex-col relative">
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isLoading={isLoading}
      />
      <div className="flex-1 overflow-y-auto p-4 pb-36 md:pb-32 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {tracks.map((track) => (
            <TrackCard
              key={track.trackId}
              track={track}
              isPlaying={isPlaying}
              currentTrack={currentTrack}
              onPlayPause={handlePlayPause}
            />
          ))}
          {!isLoading && tracks.length === 0 && searchTerm && (
            <div className="col-span-full text-center text-gray-500 mt-10">
              No result.
            </div>
          )}
        </div>
      </div>
      <BottomPlayer
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onPlayPause={handlePlayPause}
        currentTime={currentTime}
        duration={duration}
        onSeek={handleSeek}
        volume={volume}
        setVolume={setVolume}
        onVolumeToggle={handleVolumeToggle}
      />
    </div>
  );
}

export default App;
