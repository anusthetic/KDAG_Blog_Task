import React from "react";
import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    

    <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl hover:border-orange-500 hover:-translate-y-2 transition duration-300 ">

      <Link
        to={`/blog/${blog.id}`}
        className="mt-8 text-orange-400 hover:text-orange-300 transition"
      >

      <img src={blog.image} className="w-full h-56 object-cover rounded-xl"/>

      <h2 className="text-2xl font-bold text-white mb-4">
        {blog.title}
      </h2>

      <p className="text-gray-400">
        {blog.date}
      </p>

      <br/>

      <p className="text-gray-400">
        Author:{" "}
        <br/>
        {blog.author.map((author, index) => (
          <span key={index}>
            {author}
            {index !== blog.author.length - 1 && ", "}
          </span>
        ))}
      </p>

      <br/>

      <p className="text-gray-400">
        Tags:{" "}
        <br/>
        {blog.tags.map((tag, index) => (
          <span key={index}>
            {tag}
            {index !== blog.tags.length - 1 && ", "}
          </span>
        ))}
      </p>

      <br/>

      <p className="text-gray-400">
        Domain:{" "}
        <br/>
        {blog.domain.map((domain, index) => (
          <span key={index}>
            {domain}
            {index !== blog.domain.length - 1 && ", "}
          </span>
        ))}
      </p>

      <br/>

      <p className="text-gray-400 line-clamp-3">
        {blog.summary}
      </p>

      <div className="mt-auto pt-6">
        <p className="text-orange-400 hover:text-orange-300 transition">
          Read More →
        </p>
      </div>

      </Link>

    </div>
  );
}