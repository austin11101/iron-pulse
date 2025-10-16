import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dumbbell, Users, Trophy, Heart, ArrowRight, Star } from "lucide-react";
import strengthImage from "@/assets/strength-training.jpg";
import cardioImage from "@/assets/cardio.jpg";
import crossfitImage from "@/assets/crossfit.jpg";

const Home = () => {
  const featuredPrograms = [
    {
      title: "Strength Training",
      description: "Build muscle and increase power with our expert-designed strength programs.",
      image: strengthImage,
      link: "/programs#strength",
    },
    {
      title: "Cardio Blast",
      description: "Boost endurance and burn calories with high-intensity cardio workouts.",
      image: cardioImage,
      link: "/programs#cardio",
    },
    {
      title: "CrossFit",
      description: "Push your limits with functional fitness and dynamic movements.",
      image: crossfitImage,
      link: "/programs#crossfit",
    },
  ];

  const features = [
    {
      icon: Dumbbell,
      title: "Premium Equipment",
      description: "Access to the latest fitness technology and equipment",
    },
    {
      icon: Users,
      title: "Expert Trainers",
      description: "Certified professionals dedicated to your success",
    },
    {
      icon: Trophy,
      title: "Proven Results",
      description: "Track your progress and celebrate your victories",
    },
    {
      icon: Heart,
      title: "Supportive Community",
      description: "Train alongside motivated members who inspire you",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Member since 2022",
      content: "IronPulse transformed not just my body, but my entire lifestyle. The trainers are incredible and the community is so supportive!",
      rating: 5,
    },
    {
      name: "Mike Rodriguez",
      role: "Member since 2021",
      content: "Best gym I've ever joined. The equipment is top-notch and the programs are challenging yet achievable. Highly recommend!",
      rating: 5,
    },
    {
      name: "Emily Chen",
      role: "Member since 2023",
      content: "The personal training here is exceptional. My trainer helped me achieve goals I never thought possible. Worth every penny!",
      rating: 5,
    },
  ];

  return (
    <div>
      <Hero />

      {/* Features Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Why Choose <span className="text-primary">IronPulse</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We provide everything you need to succeed on your fitness journey
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-primary">Programs</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our most popular training programs designed to help you reach your goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPrograms.map((program, index) => (
              <Card key={index} className="bg-card border-border overflow-hidden group hover:border-primary transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-2xl mb-3">{program.title}</h3>
                  <p className="text-muted-foreground mb-4">{program.description}</p>
                  <Link to={program.link}>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground group/btn">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/programs">
              <Button size="lg" className="bg-gradient-primary hover:shadow-intense font-bold">
                View All Programs
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Member <span className="text-primary">Success Stories</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Real results from real people who transformed their lives at IronPulse
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-card border-border">
                <CardContent className="p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-primary border-0 overflow-hidden relative">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }} />
            </div>
            <CardContent className="p-12 md:p-16 text-center relative z-10">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Ready to Start Your Transformation?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
                Join hundreds of members who have already transformed their lives. Your journey begins today.
              </p>
              <Link to="/membership">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold hover:scale-105 transition-transform">
                  Get Started Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
