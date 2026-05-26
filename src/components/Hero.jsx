import React from "react";


export default function Hero() {
  return (
    <section className="relative z-10 flex flex-col justify-center min-h-screen px-10 md:px-20">

      <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight">

        Explore <span className="text-orange-500">Blogs</span>

        <br />

        & Resources

      </h1>

      <p className="text-gray-400 mt-6 max-w-xl text-lg leading-relaxed">

        Discover curated blogs, coding resources, notes and learning
        content from multiple domains.

      </p>

      <div className="flex gap-5 mt-10">

        <button className="bg-orange-500 px-8 py-3 rounded-full text-white font-semibold hover:scale-105 transition duration-300">

          Explore

        </button>

        <button className="border border-white px-8 py-3 rounded-full text-white hover:bg-white hover:text-black transition duration-300">

          Learn More

        </button>

      </div>

    </section>
  );
}