import React from "react";
import { useState } from "react";
import Header from "../components/Header";
import BlogCard from "../components/Blogcard";
import blogs from "../data/data.json";
import filterBlogs from "../utils/filterBlogs";
import Hero from "../components/Hero";
import BackgroundEffects from "../components/BackgroundEffects";


function Home(){

    const [search,setSearch]=useState("");

    const [domain,setDomain]=useState("All");

    const [tag,setTag]=useState("All");

    const filterblogs = filterBlogs(blogs,search,domain,tag);

    return(

        <div className="min-h-screen bg-black overflow-hidden relative">

            <Header
                search={search}
                setSearch={setSearch}

                domain={domain}
                setDomain={setDomain}

                tag={tag}
                setTag={setTag}
            />

            <BackgroundEffects/>

            <Hero/>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 justify-items-center relative z-10 max-w-6xl mx-auto px-6 py-24">

                {filterblogs.map((blog)=>(
                    <BlogCard
                        key={blog.id}
                        blog={blog}
                    />
                ))}

            </div>

        </div>

    );

}

export default Home;