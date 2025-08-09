import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@alexdev.com",
    href: "mailto:hello@alexdev.com"
  },
  {
    icon: Phone,
    title: "Phone",
    value: "+1 (555) 123-4567",
    href: "tel:+15551234567"
  },
  {
    icon: MapPin,
    title: "Location",
    value: "San Francisco, CA",
    href: "#"
  }
];

const ContactSection = () => {
  return (
    <section className="py-32 px-6 relative">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-glow opacity-20 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 gradient-text">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? I'd love to hear about it. 
            Let's discuss how we can bring your ideas to life.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <Card className="glass glow-card p-8">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>
            
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium mb-2 block">
                    Name
                  </Label>
                  <Input 
                    id="name"
                    className="glass border-glass-border/30 focus:border-primary/50"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium mb-2 block">
                    Email
                  </Label>
                  <Input 
                    id="email"
                    type="email"
                    className="glass border-glass-border/30 focus:border-primary/50"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="subject" className="text-sm font-medium mb-2 block">
                  Subject
                </Label>
                <Input 
                  id="subject"
                  className="glass border-glass-border/30 focus:border-primary/50"
                  placeholder="What's this about?"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-sm font-medium mb-2 block">
                  Message
                </Label>
                <Textarea 
                  id="message"
                  rows={5}
                  className="glass border-glass-border/30 focus:border-primary/50 resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <Button variant="hero" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Get in Touch</h3>
              <p className="text-muted-foreground leading-relaxed mb-8">
                I'm always open to discussing new opportunities, creative projects, 
                or just having a chat about technology and development.
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info) => (
                <Card key={info.title} className="glass p-6 hover:glow-primary transition-smooth group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-gradient-primary rounded-xl group-hover:shadow-glow transition-smooth">
                      <info.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{info.title}</h4>
                      <p className="text-muted-foreground">{info.value}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="pt-8">
              <Card className="glass p-6 text-center">
                <h4 className="font-semibold mb-2">Available for freelance</h4>
                <p className="text-muted-foreground text-sm mb-4">
                  I'm currently available for new projects and collaborations
                </p>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-sm text-green-500 font-medium">Available Now</span>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;