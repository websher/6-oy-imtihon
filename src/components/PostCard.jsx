import { ArrowRight, Calendar } from "lucide-react";

const PostCard = ({ post }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow group cursor-pointer">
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
        <button className="text-indigo-600 hover:text-indigo-700 font-medium flex items-center gap-1 group">
          Read more
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
export default PostCard;
