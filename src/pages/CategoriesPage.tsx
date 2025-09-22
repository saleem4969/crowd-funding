import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Laptop, 
  Leaf, 
  Palette, 
  Gamepad2, 
  Music, 
  Camera,
  BookOpen,
  Utensils,
  Heart,
  Wrench
} from 'lucide-react';

const CategoriesPage = () => {
  const categories = [
    {
      name: 'Technology',
      description: 'Innovative gadgets, apps, and tech solutions',
      icon: Laptop,
      projectCount: 1247,
      color: 'from-blue-500 to-cyan-500'
    },
    {
      name: 'Sustainability',
      description: 'Eco-friendly products and environmental solutions',
      icon: Leaf,
      projectCount: 856,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'Art & Design',
      description: 'Creative projects, art installations, and design innovations',
      icon: Palette,
      projectCount: 934,
      color: 'from-purple-500 to-pink-500'
    },
    {
      name: 'Games',
      description: 'Board games, video games, and interactive entertainment',
      icon: Gamepad2,
      projectCount: 612,
      color: 'from-orange-500 to-red-500'
    },
    {
      name: 'Music',
      description: 'Albums, instruments, and music-related projects',
      icon: Music,
      projectCount: 423,
      color: 'from-indigo-500 to-purple-500'
    },
    {
      name: 'Film & Video',
      description: 'Independent films, documentaries, and video content',
      icon: Camera,
      projectCount: 378,
      color: 'from-teal-500 to-blue-500'
    },
    {
      name: 'Publishing',
      description: 'Books, magazines, and written content',
      icon: BookOpen,
      projectCount: 291,
      color: 'from-amber-500 to-orange-500'
    },
    {
      name: 'Food & Beverage',
      description: 'Culinary innovations and food-related products',
      icon: Utensils,
      projectCount: 267,
      color: 'from-rose-500 to-pink-500'
    },
    {
      name: 'Health & Wellness',
      description: 'Fitness products, health apps, and wellness solutions',
      icon: Heart,
      projectCount: 189,
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Hardware',
      description: 'Physical products, tools, and manufacturing projects',
      icon: Wrench,
      projectCount: 156,
      color: 'from-gray-500 to-slate-500'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Project Categories</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore projects across various categories and find the perfect innovation to support.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Card 
                key={category.name} 
                className="group hover:shadow-lg transition-all duration-300 cursor-pointer border-2 hover:border-primary/20"
              >
                <CardHeader className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {category.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="mb-4 text-sm">
                    {category.description}
                  </CardDescription>
                  <Badge variant="secondary" className="text-xs">
                    {category.projectCount.toLocaleString()} projects
                  </Badge>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Popular Categories Section */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Most Popular This Month</h2>
            <p className="text-muted-foreground">
              Discover the categories that are trending among creators and backers.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {categories.slice(0, 3).map((category, index) => {
              const IconComponent = category.icon;
              return (
                <Card key={category.name} className="relative overflow-hidden group hover:shadow-xl transition-all duration-300">
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-5 group-hover:opacity-10 transition-opacity`} />
                  <CardHeader className="relative">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{category.name}</CardTitle>
                        <Badge variant="secondary" className="mt-1">
                          #{index + 1} Trending
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="relative">
                    <p className="text-muted-foreground text-sm mb-3">
                      {category.description}
                    </p>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground">
                        {category.projectCount.toLocaleString()} projects
                      </span>
                      <span className="text-success font-medium">
                        +{Math.floor(Math.random() * 50 + 10)}% this month
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoriesPage;