import { ArrowRight } from "lucide-react";
import PostCard from "./PostCard";

const PostsSection = () => {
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
      categoryColor: "bg-indigo-600",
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
      categoryColor: "bg-indigo-600",
      image:
        "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800&h=400&fit=crop",
      date: "Nov 15, 2025",
      title: "Design Principles That Matter",
      description:
        "Essential design principles every creator should know to build stunning user experiences.",
    },
  ];

  return (
    <section className="px-6 py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold text-gray-900">Latest Posts</h2>
            <p className="mt-2 text-gray-600">
              Check out our most recent articles
            </p>
          </div>
          <button className="px-6 py-2 bg-white text-gray-700 rounded-lg hover:bg-gray-100 transition-colors border border-gray-200 flex items-center gap-2">
            View All
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default PostsSection;
