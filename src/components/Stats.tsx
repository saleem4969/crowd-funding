import { TrendingUp, Users, DollarSign, CheckCircle } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: DollarSign,
      label: "Total Pledged",
      value: "$847.2M",
      description: "pledged to projects",
    },
    {
      icon: CheckCircle,
      label: "Successful Projects",
      value: "15,832",
      description: "projects funded",
    },
    {
      icon: Users,
      label: "Active Backers",
      value: "1.2M",
      description: "people supporting innovation",
    },
    {
      icon: TrendingUp,
      label: "Success Rate",
      value: "68%",
      description: "of projects reach their goal",
    },
  ];

  return (
    <section className="py-16 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Powering Innovation Worldwide
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Join a global community that's funded thousands of creative projects
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/10 rounded-full mb-4 group-hover:bg-primary-foreground/20 transition-colors duration-300">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-lg font-medium mb-1">{stat.label}</div>
              <div className="text-sm opacity-75">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;