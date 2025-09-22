import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Clock, MapPin, TrendingUp } from "lucide-react";

interface ProjectCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  creator: string;
  location: string;
  fundingGoal: number;
  currentFunding: number;
  backers: number;
  daysLeft: number;
  featured?: boolean;
}

const ProjectCard = ({
  title,
  description,
  image,
  category,
  creator,
  location,
  fundingGoal,
  currentFunding,
  backers,
  daysLeft,
  featured = false,
}: ProjectCardProps) => {
  const fundingPercentage = (currentFunding / fundingGoal) * 100;
  const isUrgent = daysLeft <= 3;
  const isPopular = backers > 100;

  return (
    <Card className="group cursor-pointer overflow-hidden border-0 bg-gradient-to-br from-card to-card/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="secondary" className="bg-background/90 backdrop-blur">
            {category}
          </Badge>
          {featured && (
            <Badge className="bg-gradient-to-r from-accent to-accent-light">
              <TrendingUp className="w-3 h-3 mr-1" />
              Featured
            </Badge>
          )}
        </div>
        {isUrgent && (
          <div className="absolute top-3 right-3">
            <Badge variant="destructive" className="animate-pulse">
              <Clock className="w-3 h-3 mr-1" />
              {daysLeft}d left
            </Badge>
          </div>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="space-y-2">
          <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground text-sm line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>by {creator}</span>
            <span>•</span>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {location}
            </div>
          </div>
        </div>
        
        <div className="mt-4 space-y-2">
          <Progress value={fundingPercentage} />
          <div className="flex justify-between items-center text-sm">
            <div className="space-y-1">
              <div className="font-semibold text-foreground">
                ${currentFunding.toLocaleString()}
              </div>
              <div className="text-muted-foreground">
                raised of ${fundingGoal.toLocaleString()}
              </div>
            </div>
            <div className="text-right space-y-1">
              <div className="font-semibold text-foreground">
                {Math.round(fundingPercentage)}%
              </div>
              <div className="text-muted-foreground">
                funded
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-4 py-3 bg-muted/30">
        <div className="flex justify-between items-center w-full text-sm">
          <div className="flex items-center gap-4">
            <span className="font-medium">{backers} backers</span>
            {isPopular && (
              <Badge variant="outline" className="text-xs">
                Popular
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="w-4 h-4" />
            {daysLeft} days to go
          </div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default ProjectCard;