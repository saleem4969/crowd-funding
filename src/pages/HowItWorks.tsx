import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Lightbulb, 
  Target, 
  Users, 
  CheckCircle,
  ArrowRight,
  DollarSign,
  Shield,
  Clock
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: 1,
      title: 'Create Your Project',
      description: 'Share your innovative idea with compelling visuals, detailed descriptions, and clear funding goals.',
      icon: Lightbulb,
      details: [
        'Upload high-quality images and videos',
        'Set realistic funding goals and timeline',
        'Create attractive reward tiers for backers',
        'Write compelling project description'
      ]
    },
    {
      number: 2,
      title: 'Set Your Goal',
      description: 'Define your funding target and campaign duration. Remember, it\'s all-or-nothing funding.',
      icon: Target,
      details: [
        'Calculate your actual project costs',
        'Include platform fees in your goal',
        'Choose optimal campaign duration (30-60 days)',
        'Plan for manufacturing and fulfillment'
      ]
    },
    {
      number: 3,
      title: 'Build Community',
      description: 'Promote your project and engage with potential backers to build momentum.',
      icon: Users,
      details: [
        'Share on social media platforms',
        'Reach out to friends and family first',
        'Engage with project comments and messages',
        'Post regular updates on progress'
      ]
    },
    {
      number: 4,
      title: 'Achieve Success',
      description: 'Once you reach your goal, collect the funds and deliver on your promises to backers.',
      icon: CheckCircle,
      details: [
        'Receive funds only if goal is met',
        'Fulfill rewards to your backers',
        'Keep backers updated on progress',
        'Build lasting relationships with supporters'
      ]
    }
  ];

  const features = [
    {
      icon: Shield,
      title: 'All-or-Nothing Funding',
      description: 'Projects must reach their funding goal to receive any money. This protects both creators and backers.'
    },
    {
      icon: DollarSign,
      title: 'Transparent Fees',
      description: 'We charge a 5% platform fee only on successfully funded projects. No hidden costs.'
    },
    {
      icon: Clock,
      title: 'Flexible Timelines',
      description: 'Choose campaign durations between 1-60 days. Most successful projects run for 30-45 days.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-br from-background via-background to-accent/5">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              How CrowdFunding Works
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Turn your innovative ideas into reality with the support of a global community. 
              Here's how our platform helps creators and backers connect.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-primary-light">
                Start a Project
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg">
                Explore Projects
              </Button>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Four Simple Steps to Success
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our streamlined process makes it easy to launch and manage your crowdfunding campaign.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <Card key={step.number} className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
                    <div className="absolute top-4 right-4">
                      <Badge variant="secondary" className="text-xs font-bold">
                        Step {step.number}
                      </Badge>
                    </div>
                    <CardHeader className="pb-4">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-primary to-accent flex items-center justify-center flex-shrink-0">
                          <IconComponent className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div>
                          <CardTitle className="text-xl mb-2">{step.title}</CardTitle>
                          <CardDescription className="text-base">
                            {step.description}
                          </CardDescription>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="h-4 w-4 text-success mr-2 flex-shrink-0" />
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Why Choose Our Platform?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                We've built our platform with features that benefit both project creators and backers.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature) => {
                const IconComponent = feature.icon;
                return (
                  <Card key={feature.title} className="text-center hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                        <IconComponent className="h-8 w-8 text-primary-foreground" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="max-w-3xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">What happens if my project doesn't reach its goal?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    If your project doesn't reach its funding goal by the deadline, no money changes hands. 
                    Backers are not charged, and you don't receive any funds. This all-or-nothing model 
                    ensures that projects only move forward when they have adequate funding.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">How much does it cost to run a campaign?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    It's free to launch a project on our platform. We only charge a 5% platform fee 
                    on successfully funded projects. Payment processing fees (typically 2.9% + $0.30 per transaction) 
                    are additional and charged by our payment partners.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">When do I receive the funds?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Funds are typically transferred to your account within 5-7 business days after your 
                    campaign successfully ends. We hold funds during the campaign period to ensure the 
                    all-or-nothing model works properly.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of creators who have successfully funded their projects.
            </p>
            <Button size="lg" variant="secondary">
              Launch Your Project Today
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorks;