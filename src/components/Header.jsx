import React from "react";
import SearchBar from "./Searchbar";
import FilterBar from "./Filterbar";
import domainicon from "../assets/domain.svg";
import tagicon from "../assets/tag.svg";
import searchicon from "../assets/search.svg";

function Header({search,setSearch,domain,setDomain,tag,setTag}){
    return(
        <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-black/40 border-b border-white/10">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-extrabold text-white tracking-wide">
                        Blog<span className="text-orange-500">Xplorer</span>
                    </h1>
                </div>

                <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">

                    <SearchBar
                        search={search}
                        setSearch={setSearch}
                    />

                    <FilterBar
                        domain={domain}
                        setDomain={setDomain}
                        tag={tag}
                        setTag={setTag}
                    />

                </div>
            </div>
            
        </header>
    );
}

export default Header;