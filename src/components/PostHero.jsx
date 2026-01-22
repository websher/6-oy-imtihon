import React from "react";

const PostHero = () => {
  return (
    <section className="w-full bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-24">
      <div className="text-center">
        <h1 className="text-[60px] font-bold text-gray-900">Explore Our Posts</h1>

        <p className="mt-3 text-[20px] text-gray-500">
          Discover amazing content from talented writers across various topics
        </p>

        <input
          type="text"
          placeholder="Search posts..."
          className="mt-8 w-full bg-white max-w-[576px] mx-auto block px-4 py-3 rounded-lg border-gray-500 shadow-sm"
        />
      </div>
    </section>
  );
};

export default PostHero;
