import React from "react";
import searchicon from "../assets/search.svg";

function SearchBar({search,setSearch}){

    return(
        <input
            
            type="text"
            placeholder="Search blogs by author or title"
            value={search}

            onChange={(e)=>setSearch(e.target.value)}
            className="bg-white/10 border border-white/20 text-white px-5 py-2 rounded-full outline-none w-full sm:w-80 md:w-96 focus:border-orange-500 transition duration-300"
        />
    );

}

export default SearchBar;