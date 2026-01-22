import { ArrowRight, Calendar } from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
const post = [
  {
    id: 2,
    category: "Productivity",
    categoryColor: "bg-green-600",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=400&fit=crop",
    date: "Nov 18, 2025",
    title: "Mastering Productivity",
    description:
      "Proven strategies and tools to boost your productivity and achieve your goals faster.",
  },
  {
    id: 3,
    category: "Design",
    categoryColor: "bg-pink-600",
    image:
      "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=400&fit=crop",
    date: "Nov 15, 2025",
    title: "Design Principles That Matter",
    description:
      "Essential design principles every creator should know to build stunning user experiences.",
  },
];
const About = () => {
  return (
    <section className=" justify-center mt-8">
      {" "}
      <Link to={"/posts"}>
        {" "}
        <button className="mb-6 text-sm px-4 text-gray-500 flex items-center gap-1 cursor-pointer">
          ← Back to Posts
        </button>
      </Link>
      <div className="max-w-3xl mx-auto px-4 py-10 mini-container">
        <span className="inline-block mb-3 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          Technology
        </span>
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          The Future of Web Development
        </h1>
        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
          <span>John Doe</span>
          <span>Nov 20, 2025</span>
        </div>
        <div className="mb-8 overflow-hidden rounded-xl">
          <img
            src=""
            alt="Shu yerga rasm bo'lishi kerak edi"
            className="w-full h-[420px] object-cover"
          />
        </div>
        <div className="prose prose-lg max-w-none text-gray-700 mb-20">
          <p className="text-4">
            The landscape of web development is constantly evolving, and 2024
            promises to bring exciting new changes that will shape how we build
            and interact with web applications.
          </p>

          <h3 className="font-semibold text-3xl text-black">
            Modern Frameworks and Tools
          </h3>
          <p>
            The rise of modern frameworks like React, Vue, and Svelte has
            revolutionized how developers approach building user interfaces.
            These tools provide powerful abstractions that make it easier to
            create complex, interactive applications while maintaining clean and
            maintainable code.
          </p>

          <h3 className="font-semibold text-3xl text-black">
            Performance and User Experience
          </h3>
          <p>
            Web performance has become more critical than ever. Users expect
            lightning-fast load times and smooth interactions. Modern web
            development focuses heavily on optimizing performance through
            techniques like code splitting, lazy loading, and efficient caching
            strategies.
          </p>

          <h3 className="font-semibold text-3xl text-black">
            The Rise of AI Integration
          </h3>
          <p>
            Artificial intelligence is becoming increasingly integrated into web
            applications, from chatbots and recommendation systems to advanced
            analytics and personalization features. This trend is only expected
            to grow as AI technologies become more accessible.
          </p>

          <h3 className="font-semibold text-3xl text-black">
            Web3 and Decentralization
          </h3>
          <p>
            The concept of Web3 and decentralized applications is gaining
            traction. Blockchain technology is being explored for various use
            cases beyond cryptocurrency, including identity management, content
            distribution, and more.
          </p>

          <h3 className="font-semibold text-3xl text-black">Conclusion</h3>
          <p>
            The future of web development is bright and full of possibilities.
            By staying up-to-date with the latest technologies and best
            practices, developers can create amazing experiences that push the
            boundaries of what's possible on the web.
          </p>
        </div>
      </div>
      <div className="max-w-5xl mx-auto mb-20">
        <div className="mb-8">
          <span className="font-bold text-4xl">Related Posts</span>
        </div>
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {post.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-pointer"
          >
            <div className="relative overflow-hidden">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <span
                className={`absolute top-4 left-4 px-3 py-1 ${post.categoryColor} text-white text-sm rounded-full font-medium`}
              >
                {post.category}
              </span>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {post.title}
              </h3>

              <p className="text-gray-600 mb-4">{post.description}</p>

              <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1">
                Read more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>
        </div>
      </div>
    </section>
  );
};

export default About;
