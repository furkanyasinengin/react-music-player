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
    <div className="fixed bottom-0 left-0 right-0 bg-[#181818]/95 backdrop-blur-lg border-t border-gray-800 px-3 md:px-6 py-2 md:py-3 flex items-center justify-between z-50 animate-slide-up shadow-2xl">
      <div className="flex items-center gap-2 md:gap-3 w-auto md:w-1/4 max-w-[40%]">
        <img
          src={currentTrack.artworkUrl100}
          alt={currentTrack.trackName}
          className={`w-10 h-10 md:w-14 md:h-14 rounded-full shadow-lg ${
            isPlaying ? "animate-[spin_5s_linear_infinite] rounded-full" : ""
          }`}
        />
        <div className="flex flex-col truncate">
          <span className="text-white font-semibold text-xs md:text-base truncate">
            {currentTrack.trackName}
          </span>
          <span className="text-gray-400 text-[10px] md:text-sm truncate">
            {currentTrack.artistName}
          </span>
        </div>
      </div>

      <div className="absolute top-0 left-0 right-0 md:static md:flex md:flex-1 md:items-center md:justify-center md:gap-3 md:px-8 w-full md:w-auto h-1 md:h-auto group">
        <span className="hidden md:block text-xs text-gray-400 font-mono min-w-[35px] text-right">
          {formatTime(currentTime)}
        </span>
        <div
          onClick={(e) => {
            const totalWith = e.currentTarget.getBoundingClientRect().width;
            const point = e.nativeEvent.offsetX;
            const second = (point / totalWith) * duration;
            onSeek(second);
          }}
          className="relative w-full md:max-w-lg h-1 md:h-1.5 bg-gray-600/50 md:bg-gray-600 md:rounded-full overflow-hidden cursor-pointer"
        >
          <div
            style={{ width: `${progress}%` }}
            className="h-full bg-green-500 rounded-full transition-all duration-100 ease-linear"
          ></div>
        </div>
        <span className="hidden md:block text-xs text-gray-400 font-mono min-w-[35px]">
          {formatTime(duration)}
        </span>
      </div>

      <div className="w-auto md:w-1/4 flex items-center justify-end gap-3 md:gap-4">
        <button
          onClick={() => onPlayPause(currentTrack)}
          className="p-2 md:p-3 rounded-full bg-white text-black hover:scale-110 hover:bg-green-400 transition-all shadow-lg shrink-0"
        >
          {isPlaying ? (
            <Pause className="w-4 h-4 md:w-5 md:h-5 fill-current" />
          ) : (
            <Play className="w-4 h-4 md:w-5 md:h-5 fill-current ml-0.5" />
          )}
        </button>
        <div className="flex items-center gap-1 md:gap-2 group">
          <div className="hidden sm:block">{getVolumeIcon()}</div>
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
            className="w-16 md:w-24 h-1 rounded-lg appearance-none cursor-pointer accent-green-500 hover:accent-green-400"
          />
        </div>
      </div>
    </div>
  );
};

export default BottomPlayer;
