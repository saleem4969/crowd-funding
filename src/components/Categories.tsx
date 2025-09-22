import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Smartphone, 
  Palette, 
  Gamepad2, 
  Lightbulb, 
  Music, 
  Camera,
  Leaf,
  Book,
  ArrowRight
} from "lucide-react";

const Categories = () => {
  const categories = [
    { icon: Smartphone, name: "Technology", count: 2847, color: "bg-blue-500" },
    { icon: Palette, name: "Art & Design", count: 1923, color: "bg-purple-500" },
    { icon: Gamepad2, name: "Games", count: 1456, color: "bg-green-500" },
    { icon: Lightbulb, name: "Innovation", count: 1234, color: "bg-yellow-500" },
    { icon: Music, name: "Music", count: 987, color: "bg-pink-500" },
    { icon: Camera, name: "Film & Video", count: 876, color: "bg-red-500" },
    { icon: Leaf, name: "Environment", count: 654, color: "bg-emerald-500" },
    { icon: Book, name: "Publishing", count: 543, color: "bg-indigo-500" },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Explore by Category
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From cutting-edge tech to creative arts, find projects that match your interests
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <div
              key={index}
              className="group cursor-pointer p-6 rounded-2xl border bg-card hover:bg-card/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="text-center space-y-4">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${category.color} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <Badge variant="secondary" className="text-xs">
                    {category.count} projects
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            className="hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            View All Categories
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Categories;