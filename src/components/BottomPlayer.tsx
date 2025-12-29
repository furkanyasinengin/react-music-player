import React from "react";
import type { ITunesTrack } from "../types";
import { Pause, Play, Volume1, Volume2, VolumeX } from "lucide-react";

type BottomPlayerProps = {
  currentTrack: ITunesTrack | null;
  isPlaying: boolean;
  onPlayPause: (track: ITunesTrack) => void;
  currentTime: number;
  duration: number;
  onSeek: (amount: number) => void;
  volume: number;
  setVolume: (volume: number) => void;
  onVolumeToggle: () => void;
};

const formatTime = (time: number) => {
  if (!time || isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
};

const BottomPlayer = ({
  currentTrack,
  isPlaying,
  onPlayPause,
  currentTime,
  duration,
  onSeek,
  volume,
  setVolume,
  onVolumeToggle,
}: BottomPlayerProps): React.ReactElement | null => {
  if (!currentTrack) return null;
  const progress = duration ? (currentTime / duration) * 100 : 0;

  const volumeIconClass =
    "w-5 h-5 text-gray-400 group-hover:text-white transition-colors cursor-pointer";

  const getVolumeIcon = () => {
    if (volume === 0)
      return <VolumeX onClick={onVolumeToggle} className={volumeIconClass} />;
    if (volume < 0.5)
      return <Volume1 onClick={onVolumeToggle} className={volumeIconClass} />;
    return <Volume2 onClick={onVolumeToggle} className={volumeIconClass} />;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#181818]/90 backdrop-blur-lg border-t border-gray-800 p-4 flex items-center justify-between z-50 animate-slide-up">
      <div className="flex items-center gap-3 w-1/4 min-w-[150px]">
        <img
          src={currentTrack.artworkUrl100}
          alt={currentTrack.trackName}
          className={`w-14 h-14 rounded-full shadow-lg ${
            isPlaying ? "animate-[spin_5s_linear_infinite] rounded-full" : ""
          }`}
        />
        <div className="flex flex-col truncate">
          <span className="text-white font-semibold text-sm md:text-base">
            {currentTrack.trackName}
          </span>
          <span className="text-gray-400 text-xs md:text-sm">
            {currentTrack.artistName}
          </span>
        </div>
      </div>
      <div className="flex flex-1 items-center justify-center gap-3 px-4">
        <span className="text-xs text-gray-400 font-mono min-w-[35px] text-right">
          {formatTime(currentTime)}
        </span>
        <div
          onClick={(e) => {
            const totalWith = e.currentTarget.getBoundingClientRect().width;
            const point = e.nativeEvent.offsetX;
            const second = (point / totalWith) * duration;
            onSeek(second);
          }}
          className="relative w-full max-w-lg h-1.5 bg-gray-600 rounded-full overflow-hidden cursor-pointer group"
        >
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-green-500 rounded-full transition-all duration-100 ease-linear"
          ></div>
        </div>

        <span className="text-xs text-gray-400 font-mono min-w-[35px]">
          {formatTime(duration)}
        </span>
      </div>

      <div className="w-1/4 flex justify-end gap-4">
        <button
          onClick={() => onPlayPause(currentTrack)}
          className="p-3 rounded-full bg-white text-black hover:scale-105 hover:bg-green-400 transition-all shadow-lg"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-0.5" />
          )}
        </button>
        <div className="flex items-center gap-2 group">
          {getVolumeIcon()}
          <input
            style={{
              background: `linear-gradient(to right, #22c55e ${
                volume * 100
              }%, #4b5563 ${volume * 100}%)`,
            }}
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-1 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400"
          />
        </div>
      </div>
    </div>
  );
};

export default BottomPlayer;
