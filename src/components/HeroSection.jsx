import { ArrowRight } from "lucide-react";
import Button from "./button";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="px-6 py-20 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
            Create, Read,
            <br />
            <span className="text-indigo-600">Inspire.</span>
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Discover stories written by amazing people. Share your knowledge and
            inspire others with your unique perspective.
          </p>
          <div className="mt-8 flex gap-4">
            <Link to={"/posts"}>
              <Button variant="primary">
                Explore Posts
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>

            <Link to={"/about"}>
              <Button variant="secondary">Get Started</Button>
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop"
              alt="Team collaboration"
              className="rounded-lg w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
export default HeroSection;
