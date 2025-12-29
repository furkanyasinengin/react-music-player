import React from "react";

type SearchBarProps = {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  isLoading: boolean;
};

const SearchBar = ({
  searchTerm,
  setSearchTerm,
  isLoading,
}: SearchBarProps): React.ReactElement => {
  return (
    <div className="h-1/4 flex flex-col items-center justify-center gap-4 border-b border-gray-800 bg-gradient-to-b from-[#1e1e1e] to-[#121212]">
      <h2 className="text-4xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 pb-2">
        GrooveBox
      </h2>
      <span className="text-[10px] font-medium tracking-[0.2em] text-gray-500 uppercase -mt-4">
        Powered by iTunes API
      </span>
      <input
        name="search"
        placeholder="Search"
        className="w-80 p-4 bg-[#2a2a2a] text-white rounded-full border border-gray-700 focus:outline-none focus:border-green-500 transition-all text-center placeholder-gray-500"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        type="text"
      />
      <div className="h-4">
        {isLoading && (
          <span className="text-green-500 text-sm animate-pulse">
            Searching iTunes...
          </span>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
