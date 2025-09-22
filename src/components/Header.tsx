import { Button } from "@/components/ui/button";
import { Search, User, PlusCircle, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleAuthAction = () => {
    if (user) {
      signOut();
    } else {
      navigate('/auth');
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 hidden md:flex">
          <Link to="/" className="mr-6 flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <span className="text-sm font-bold text-primary-foreground">CF</span>
            </div>
            <span className="hidden font-bold sm:inline-block">CrowdFunding</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              to="/discover"
            >
              Discover
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              to="/categories"
            >
              Categories
            </Link>
            <Link
              className="transition-colors hover:text-foreground/80 text-foreground/60"
              to="/how-it-works"
            >
              How it Works
            </Link>
          </nav>
        </div>
        
        {/* Search */}
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full flex-1 md:w-auto md:flex-none">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search projects..."
                className="pl-8 md:w-[300px] lg:w-[400px]"
              />
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2">
            {user ? (
              <>
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Welcome back!
                </span>
                <Button variant="outline" size="sm" onClick={handleAuthAction}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Sign out
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Start a project
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" onClick={handleAuthAction}>
                  <User className="h-4 w-4 mr-2" />
                  Sign in
                </Button>
                <Button size="sm" className="bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary">
                  <PlusCircle className="h-4 w-4 mr-2" />
                  Start a project
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;