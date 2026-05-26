import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Link } from "react-router-dom";

import blogs from "../data/data.json";

export default function BlogDetail() {

  const { id } = useParams();

  const blog = blogs.find((b) => b.id === Number(id));

  return (

    <div className="min-h-screen bg-black text-white px-8 py-20">

      

      <div className="max-w-4xl mx-auto">

        <Link
          to={`/`}
          className="mt-8 text-orange-400 hover:text-orange-300 transition"
        >
          ← All Blogs/
        </Link>

        <h1 className="text-5xl font-bold mt-10">

          {blog.title}

        </h1>

        <br/>

        <p>
          {blog.summary}
        </p>
        
        <br/>

        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-[400px] object-cover rounded-3xl"
        />

        <p className="text-gray-400 mt-4">

          {blog.date}

        </p>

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

        <div className="flex gap-3 mt-5 flex-wrap">

          {blog.tags.map((tag, index) => (

            <span
              key={index}
              className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full"
            >

              {tag}

            </span>

          ))}

        </div>

        <p className="whitespace-pre-line text-gray-300 leading-relaxed text-lg mt-10">

          <ReactMarkdown>{blog.content}</ReactMarkdown>

        </p>

      </div>

    </div>
  );
}