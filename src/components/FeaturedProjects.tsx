import ProjectCard from "./ProjectCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import smartwatchImage from "@/assets/project-smartwatch.jpg";
import ecoBottleImage from "@/assets/project-eco-bottle.jpg";
import earbudsImage from "@/assets/project-earbuds.jpg";

const FeaturedProjects = () => {
  const featuredProjects = [
    {
      id: "1",
      title: "SmartWatch Pro: The Future of Wearable Tech",
      description: "Revolutionary smartwatch with 14-day battery life, advanced health monitoring, and seamless smartphone integration.",
      image: smartwatchImage,
      category: "Technology",
      creator: "TechInnovate",
      location: "San Francisco, CA",
      fundingGoal: 50000,
      currentFunding: 37250,
      backers: 286,
      daysLeft: 12,
      featured: true,
    },
    {
      id: "2",
      title: "EcoBottle: Sustainable Hydration for Everyone",
      description: "Made from 100% recycled materials, this bottle purifies water while reducing plastic waste by 90%.",
      image: ecoBottleImage,
      category: "Environment",
      creator: "GreenTech Solutions",
      location: "Portland, OR",
      fundingGoal: 25000,
      currentFunding: 28500,
      backers: 142,
      daysLeft: 8,
      featured: true,
    },
    {
      id: "3",
      title: "AirPods Killer: Premium Wireless Audio",
      description: "Studio-quality wireless earbuds with adaptive noise cancellation and 48-hour battery life.",
      image: earbudsImage,
      category: "Audio",
      creator: "SoundTech",
      location: "Austin, TX",
      fundingGoal: 75000,
      currentFunding: 89250,
      backers: 523,
      daysLeft: 2,
      featured: true,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover innovative projects from creators around the world. 
            Support the ideas that inspire you.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View All Projects
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;