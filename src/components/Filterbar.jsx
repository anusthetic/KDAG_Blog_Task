import React from "react";
import blogs from "../data/data.json";

function FilterBar({domain,setDomain,tag,setTag}){

    const uniqueDomains = ["All Domains",...new Set(blogs.flatMap((blog)=>blog.domain))];
    const uniqueTags = ["All Tags",...new Set(blogs.flatMap((blog)=>blog.tags).flat())];

    return(
        <>
            <select
                value={domain}
                onChange={(e)=>{
                    setDomain(e.target.value)
                }}
                className="bg-black border border-white/20 text-white px-4 py-2 rounded-full outline-none focus:border-orange-500"

            >

                {uniqueDomains.map((dom,index)=>(
                    <option key={index} value={dom}>
                        {dom}
                    </option>
                ))}

            </select>

            <select
            value={tag}
            onChange={(e)=>{
                setTag(e.target.value)
            }}
            className="bg-black border border-white/20 text-white px-4 py-2 rounded-full outline-none focus:border-orange-500"

        >

            {uniqueTags.map((tag,index)=>(
                <option key={index} value={tag}>
                    {tag}
                </option>
            ))}

        </select>
        </>
    );
}

export default FilterBar;