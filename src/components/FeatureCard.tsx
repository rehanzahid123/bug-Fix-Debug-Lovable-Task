import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <Card className="p-8 bg-[var(--glass-background)] border-[var(--glass-border)] backdrop-blur-glass shadow-glass hover:shadow-glow transition-all duration-300 hover:scale-105 group">
      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-6 group-hover:shadow-glow transition-all duration-300">
        <Icon className="w-6 h-6 text-primary-foreground" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
      
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </Card>
  );
};

export default FeatureCard;