import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Search } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="CrowdFunding Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-accent/80" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground leading-tight">
            Bring Your Ideas to
            <span className="bg-gradient-to-r from-accent-light to-accent bg-clip-text text-transparent">
              {" "}Life
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-2xl mx-auto">
            Join thousands of creators and backers building the future together.
            Fund innovation, support creativity, and make dreams reality.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent-light text-accent-foreground shadow-lg hover:shadow-xl transition-all duration-300 text-lg px-8 py-6"
            >
              Start Your Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 py-6"
            >
              <Play className="mr-2 h-5 w-5" />
              Watch How It Works
            </Button>
          </div>
          
          {/* Quick Search */}
          <div className="pt-8">
            <div className="max-w-md mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search for projects..."
                className="w-full pl-12 pr-4 py-4 rounded-full bg-background/90 backdrop-blur border-0 shadow-lg focus:outline-none focus:ring-2 focus:ring-accent text-foreground placeholder-muted-foreground"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-accent rounded-full animate-ping opacity-60" />
      <div className="absolute bottom-32 right-16 w-3 h-3 bg-accent-light rounded-full animate-pulse opacity-40" />
      <div className="absolute top-1/3 right-20 w-1 h-1 bg-primary-foreground rounded-full animate-bounce opacity-80" />
    </section>
  );
};

export default Hero;