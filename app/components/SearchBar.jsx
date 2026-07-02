import React from "react";
import { Search } from "lucide-react";

function SearchBar() {
  return (
    <div>
      <Search className="w-5 h-5 hover:text-green-400 hoverEffect cursor-pointer" />
    </div>
  );
}

export default SearchBar;
