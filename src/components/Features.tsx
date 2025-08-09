import FeatureCard from "./FeatureCard";
import { Code2, Palette, Zap, Shield, Smartphone, Globe } from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Code2,
      title: "Modern Tech Stack",
      description: "Built with React, TypeScript, Tailwind CSS, and the latest web technologies for optimal performance."
    },
    {
      icon: Palette,
      title: "Beautiful Design",
      description: "Stunning UI components with glassmorphism effects, smooth animations, and responsive design."
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with fast loading times, efficient rendering, and smooth user experience."
    },
    {
      icon: Shield,
      title: "Type Safe",
      description: "Full TypeScript support for better code quality, fewer bugs, and enhanced developer experience."
    },
    {
      icon: Smartphone,
      title: "Mobile First",
      description: "Responsive design that works perfectly on all devices, from mobile phones to desktop screens."
    },
    {
      icon: Globe,
      title: "Modern Features",
      description: "Progressive web app capabilities, dark mode support, and modern web standards implementation."
    }
  ];

  return (
    <section className="py-24 px-6 relative">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-secondary rounded-full opacity-10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Powerful <span className="bg-gradient-primary bg-clip-text text-transparent">Features</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build modern, fast, and beautiful web applications
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-fade-in"
              style={{ 
                animationDelay: `${index * 0.1}s`
              }}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;