import { Button } from "@/components/ui/button";
import { ArrowDown, Github, Mail, Linkedin } from "lucide-react";
import heroBackground from "@/assets/hero-background.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/70" />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-gradient-primary rounded-full opacity-20 blur-xl float" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-gradient-secondary rounded-full opacity-15 blur-2xl float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-gradient-accent rounded-full opacity-25 blur-lg float" style={{ animationDelay: '4s' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <div className="animate-fade-in">
          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            Hi, I'm{" "}
            <span className="gradient-text">Alex</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Full-Stack Developer crafting beautiful digital experiences with modern technologies
          </p>
        </div>

        <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center items-center mb-16" style={{ animationDelay: '0.2s' }}>
          <Button variant="hero" size="xl">
            View My Work
          </Button>
          <Button variant="glass" size="xl">
            Get In Touch
          </Button>
        </div>

        {/* Social Links */}
        <div className="animate-slide-up flex gap-6 justify-center mb-16" style={{ animationDelay: '0.4s' }}>
          <Button variant="ghost" size="icon" className="glass hover:bg-primary/20">
            <Github className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="glass hover:bg-primary/20">
            <Linkedin className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="glass hover:bg-primary/20">
            <Mail className="w-5 h-5" />
          </Button>
        </div>

        {/* Scroll Indicator */}
        <div className="animate-slide-up absolute bottom-8 left-1/2 transform -translate-x-1/2" style={{ animationDelay: '0.6s' }}>
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-muted-foreground">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;