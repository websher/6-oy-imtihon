import { Settings, Shield, Zap } from "lucide-react";
import FeatureCard from "./FeatureCard";

const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: "Fast",
      description:
        "Lightning-fast performance with modern web technologies for the best reading experience.",
    },
    {
      icon: Shield,
      title: "Secure",
      description:
        "Your data is protected with industry-standard security practices and encryption.",
    },
    {
      icon: Settings,
      title: "Easy to Manage",
      description:
        "Intuitive admin dashboard makes content management effortless and enjoyable.",
    },
  ];

  return (
    <section className="px-6 py-20 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900">
            Why Choose Blogify?
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Built with modern technologies and best practices to provide the
            best blogging experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};
export default FeaturesSection;
