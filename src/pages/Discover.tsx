import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProjectCard from '@/components/ProjectCard';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Filter } from 'lucide-react';

const Discover = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  // Mock project data - replace with real data from Supabase later
  const projects = [
    {
      id: '1',
      title: 'Smart Fitness Tracker',
      description: 'Next-generation wearable device with advanced health monitoring features.',
      image: '/src/assets/project-smartwatch.jpg',
      category: 'Technology',
      creator: 'TechCorp Innovation',
      location: 'San Francisco, CA',
      fundingGoal: 75000,
      currentFunding: 52300,
      backers: 234,
      daysLeft: 18
    },
    {
      id: '2',
      title: 'Eco-Friendly Water Bottle',
      description: 'Revolutionary sustainable bottle made from recycled ocean plastic.',
      image: '/src/assets/project-eco-bottle.jpg',
      category: 'Sustainability',
      creator: 'EcoDesign Studio',
      location: 'Portland, OR',
      fundingGoal: 25000,
      currentFunding: 18750,
      backers: 89,
      daysLeft: 12
    },
    {
      id: '3',
      title: 'Wireless Audio Revolution',
      description: 'Premium wireless earbuds with studio-quality sound and noise cancellation.',
      image: '/src/assets/project-earbuds.jpg',
      category: 'Technology',
      creator: 'AudioTech Labs',
      location: 'Austin, TX',
      fundingGoal: 100000,
      currentFunding: 78500,
      backers: 156,
      daysLeft: 25
    }
  ];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = category === 'all' || project.category.toLowerCase() === category.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">Discover Projects</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore innovative projects from creators around the world and help bring their ideas to life.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:space-x-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search projects..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex space-x-2">
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="sustainability">Sustainability</SelectItem>
                <SelectItem value="art">Art & Design</SelectItem>
                <SelectItem value="games">Games</SelectItem>
                <SelectItem value="music">Music</SelectItem>
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="ending">Ending Soon</SelectItem>
                <SelectItem value="funded">Most Funded</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProjects.length > 0 ? (
            filteredProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-muted-foreground text-lg">No projects found matching your criteria.</p>
              <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
            </div>
          )}
        </div>

        {/* Load More */}
        {filteredProjects.length > 0 && (
          <div className="text-center">
            <Button variant="outline" size="lg">
              Load More Projects
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Discover;