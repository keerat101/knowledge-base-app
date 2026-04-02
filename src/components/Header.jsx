import React from "react";
import { Search, Bell, ChevronDown } from "lucide-react";

const Header = () => {
  return (
    <header className="h-14 bg-[#1E1B4B] flex items-center px-4 gap-4 fixed top-0 left-0 right-0 z-50">
      {/* Logo + Brand */}
      <div className="flex items-center gap-2 min-w-[200px]">
        {/* Logo Icon */}
        <div className="w-8 h-8 rounded-full bg-[#4F46E5] flex items-center justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"
              fill="white"
              fillOpacity="0.3"
            />
            <path
              d="M8 12l3 3 5-5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <span className="text-white font-semibold text-base">Worcspace</span>

        {/* Workspace Selector */}
        <button className="ml-2 flex items-center gap-1 bg-[#2D2A5E] text-white text-sm px-3 py-1.5 rounded-md hover:bg-[#3a3670] transition-colors">
          <span>Worcspace 1</span>
          <ChevronDown size={14} />
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex-1 max-w-xl mx-auto">
        <div className="relative flex items-center">
          <Search
            size={16}
            className="absolute left-3 text-gray-400 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search..."
            className="w-full bg-[#2D2A5E] text-white placeholder-gray-400 text-sm pl-9 pr-16 py-2 rounded-md border border-transparent focus:outline-none focus:border-[#4F46E5] transition-colors"
          />
          <span className="absolute right-3 text-gray-400 text-xs bg-[#1E1B4B] px-1.5 py-0.5 rounded border border-gray-600">
            ⌘K
          </span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 ml-auto">
        <button className="text-gray-300 hover:text-white transition-colors">
          <Bell size={20} />
        </button>
        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-[#4F46E5] flex items-center justify-center text-white text-sm font-semibold cursor-pointer">
          GK
        </div>
      </div>
    </header>
  );
};

export default Header;
