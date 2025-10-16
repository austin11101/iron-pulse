import { Card, CardContent } from "@/components/ui/card";
import { Target, Award, Users, Heart } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in everything we do, from equipment to training programs.",
    },
    {
      icon: Award,
      title: "Results",
      description: "Your success is our success. We're committed to helping you achieve your fitness goals.",
    },
    {
      icon: Users,
      title: "Community",
      description: "We foster a supportive environment where everyone motivates and inspires each other.",
    },
    {
      icon: Heart,
      title: "Passion",
      description: "Our team lives and breathes fitness, bringing energy and enthusiasm to every session.",
    },
  ];

  const trainers = [
    {
      name: "Alex Martinez",
      role: "Head Strength Coach",
      specialty: "Powerlifting & Bodybuilding",
      experience: "12+ years",
    },
    {
      name: "Jessica Lee",
      role: "CrossFit Director",
      specialty: "Functional Fitness & Olympic Lifting",
      experience: "8+ years",
    },
    {
      name: "Marcus Thompson",
      role: "Personal Training Lead",
      specialty: "Weight Loss & Nutrition",
      experience: "10+ years",
    },
    {
      name: "Sarah Williams",
      role: "Yoga & Wellness Instructor",
      specialty: "Mind-Body Connection",
      experience: "7+ years",
    },
  ];

  const facilities = [
    "15,000 sq ft of premium training space",
    "State-of-the-art cardio equipment",
    "Complete free weights section",
    "Dedicated CrossFit zone",
    "Private training studios",
    "Recovery & stretching area",
    "Modern locker rooms with showers",
    "Member lounge & smoothie bar",
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              About <span className="text-primary">IronPulse</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Founded in 2015, IronPulse Fitness has been transforming lives through expert training, 
              premium facilities, and an unmatched community atmosphere. We believe fitness is not just 
              about physical transformation—it's about building confidence, discipline, and a lifestyle 
              that empowers you to be your best self.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <h2 className="font-heading text-3xl font-bold mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide a world-class fitness experience that inspires, motivates, and empowers 
                  individuals to reach their full potential. We are committed to creating an inclusive 
                  environment where everyone—from beginners to elite athletes—feels welcome and supported.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <h2 className="font-heading text-3xl font-bold mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading fitness destination that not only transforms bodies but changes lives. 
                  We envision a community where fitness becomes a sustainable lifestyle, mental health is 
                  prioritized, and every member achieves goals they once thought impossible.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Our Core <span className="text-primary">Values</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              These principles guide everything we do at IronPulse Fitness
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary transition-all duration-300 group">
                <CardContent className="p-6 text-center">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-2">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Meet Our <span className="text-primary">Expert Trainers</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Certified professionals dedicated to your success
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {trainers.map((trainer, index) => (
              <Card key={index} className="bg-card border-border hover:border-primary transition-all duration-300">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-1 text-center">{trainer.name}</h3>
                  <p className="text-primary text-sm mb-3 text-center">{trainer.role}</p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>Specialty:</strong> {trainer.specialty}</p>
                    <p><strong>Experience:</strong> {trainer.experience}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              World-Class <span className="text-primary">Facilities</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to succeed, all under one roof
            </p>
          </div>

          <Card className="bg-card border-border max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {facilities.map((facility, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="bg-primary/20 rounded-full p-1">
                      <div className="bg-primary rounded-full w-2 h-2" />
                    </div>
                    <span className="text-muted-foreground">{facility}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default About;
