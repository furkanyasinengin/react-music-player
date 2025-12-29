import React from "react";
import type { ITunesTrack } from "../types";
import { Play, Pause } from "lucide-react";

type TrackCardProps = {
  track: ITunesTrack;
  isPlaying: boolean;
  currentTrack: ITunesTrack | null;
  onPlayPause: (track: ITunesTrack) => void;
};

const TrackCard = ({
  track,
  isPlaying,
  currentTrack,
  onPlayPause,
}: TrackCardProps): React.ReactElement => {
  const isCurrentTrack = currentTrack?.trackId === track.trackId;
  const showPauseIcon = isCurrentTrack && isPlaying;
  return (
    <div
      onClick={() => onPlayPause(track)}
      className={`flex items-center gap-4 p-4 rounded-lg transition-all cursor-pointer group 
        ${
          isCurrentTrack
            ? "bg-[#282828] border border-green-500/30 shadow-lg shadow-green-900/10"
            : "bg-[#181818] hover:bg-[#282828]"
        }`}
    >
      <img
        src={track.artworkUrl100}
        alt={track.trackName}
        className={`w-16 h-16 rounded-full shadow-lg transition-all duration-700 
          ${
            isCurrentTrack && isPlaying
              ? "animate-[spin_5s_linear_infinite] rounded-full"
              : "group-hover:scale-105"
          }`}
      />

      <div className="flex flex-col overflow-hidden flex-1">
        <span
          className={`font-semibold truncate transition-colors ${
            isCurrentTrack ? "text-green-400" : "text-gray-100"
          }`}
        >
          {track.trackName}
        </span>
        <span className="text-sm text-gray-400 truncate">
          {track.artistName}
        </span>
      </div>

      <div
        className={`text-2xl transition-transform duration-300 ${
          isCurrentTrack
            ? "scale-110"
            : "opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0"
        }`}
      >
        {showPauseIcon ? (
          <Pause className="w-6 h-6 fill-current" />
        ) : (
          <Play className="w-6 h-6 fill-current ml-0.5" />
        )}
      </div>
    </div>
  );
};

export default TrackCard;
