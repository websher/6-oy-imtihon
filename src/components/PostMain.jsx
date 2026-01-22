import { ArrowRight, Calendar } from "lucide-react";
import { useState } from "react";

const categories = ["All", "Technology", "Productivity", "Design"];

const posts = [
  {
    id: 1,
    category: "Technology",
    categoryColor: "bg-indigo-600",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    date: "Nov 20, 2025",
    title: "The Future of Web Development",
    description:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
  },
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
  {
    id: 4,
    category: "Technology",
    categoryColor: "bg-indigo-600",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
    date: "Nov 20, 2025",
    title: "The Future of Web Development",
    description:
      "Exploring the latest trends and technologies shaping the future of web development in 2024.",
  },
  {
    id: 5,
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
    id: 6,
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

const PostMain = () => {
  const [active, setActive] = useState("All");

  const filteredPosts =
    active === "All" ? posts : posts.filter((post) => post.category === active);

  return (
    <section className="container py-16">
      <div className="flex justify-center mb-12">
        <div className="bg-gray-200/70 backdrop-blur px-1 py-1 rounded-xl">
          <ul className="flex items-center gap-1 text-sm font-medium">
            {categories.map((item) => (
              <li
                key={item}
                onClick={() => setActive(item)}
                className={`px-6 py-2 rounded-lg cursor-pointer transition-all duration-300
                  ${
                    active === item
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:bg-white/70 hover:text-gray-900"
                  }
                `}
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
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
    </section>
  );
};

export default PostMain;
