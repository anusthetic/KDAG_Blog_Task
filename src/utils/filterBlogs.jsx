import React from "react";

function filterBlogs(blogs,search,domain,tag){

    return blogs.filter((blog)=>{

        const matchesSearch=blog.title.toLowerCase().includes(search.toLowerCase()) || 
        blog.author.some((author) =>
            author.toLowerCase().includes(search.toLowerCase())
        );

        const matchesDomain= blog.domain.includes(domain) || domain === "All";

        const matchesTag = blog.tags.includes(tag) || tag === "All";

        return matchesSearch && matchesDomain && matchesTag;

    });
}

export default filterBlogs;