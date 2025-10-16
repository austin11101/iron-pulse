import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Dumbbell, Heart, Zap, User, Users, Clock } from "lucide-react";
import strengthImage from "@/assets/strength-training.jpg";
import cardioImage from "@/assets/cardio.jpg";
import crossfitImage from "@/assets/crossfit.jpg";
import personalImage from "@/assets/personal-training.jpg";
import yogaImage from "@/assets/yoga.jpg";

const Programs = () => {
  const programs = [
    {
      id: "strength",
      title: "Strength Training",
      description: "Build muscle, increase power, and develop functional strength with our comprehensive strength training programs. Perfect for beginners to advanced lifters.",
      image: strengthImage,
      icon: Dumbbell,
      features: [
        "Progressive overload programs",
        "Powerlifting & bodybuilding techniques",
        "Form correction and technique coaching",
        "Personalized weight progression plans",
      ],
      duration: "45-60 mins",
      intensity: "Medium to High",
    },
    {
      id: "cardio",
      title: "Cardio Blast",
      description: "High-intensity cardiovascular training designed to improve endurance, burn calories, and boost your metabolism. From HIIT to steady-state cardio.",
      image: cardioImage,
      icon: Heart,
      features: [
        "HIIT and interval training",
        "Treadmill, bike, and rowing programs",
        "Heart rate zone training",
        "Endurance building protocols",
      ],
      duration: "30-45 mins",
      intensity: "High",
    },
    {
      id: "crossfit",
      title: "CrossFit",
      description: "Functional fitness at its finest. Constantly varied, high-intensity workouts that combine weightlifting, gymnastics, and metabolic conditioning.",
      image: crossfitImage,
      icon: Zap,
      features: [
        "WOD (Workout of the Day) programming",
        "Olympic lifting instruction",
        "Skill development sessions",
        "Competition preparation",
      ],
      duration: "60 mins",
      intensity: "Very High",
    },
    {
      id: "personal",
      title: "Personal Training",
      description: "One-on-one coaching tailored specifically to your goals, fitness level, and schedule. Get personalized attention and accelerated results.",
      image: personalImage,
      icon: User,
      features: [
        "Customized workout plans",
        "Nutrition guidance and meal planning",
        "Goal setting and progress tracking",
        "Flexible scheduling",
      ],
      duration: "60 mins",
      intensity: "Customized",
    },
    {
      id: "yoga",
      title: "Yoga & Wellness",
      description: "Find balance and flexibility through various yoga styles. Perfect for recovery, stress relief, and improving mind-body connection.",
      image: yogaImage,
      icon: Users,
      features: [
        "Vinyasa, Hatha, and Yin yoga",
        "Meditation and breathwork",
        "Flexibility and mobility training",
        "Stress reduction techniques",
      ],
      duration: "60 mins",
      intensity: "Low to Medium",
    },
  ];

  const schedule = [
    { day: "Monday", classes: "Strength Training (6 AM, 12 PM, 6 PM) • CrossFit (7 AM, 5 PM) • Yoga (7 PM)" },
    { day: "Tuesday", classes: "Cardio Blast (6 AM, 5 PM) • Personal Training (All Day) • Yoga (12 PM, 7 PM)" },
    { day: "Wednesday", classes: "Strength Training (6 AM, 12 PM, 6 PM) • CrossFit (7 AM, 5 PM)" },
    { day: "Thursday", classes: "Cardio Blast (6 AM, 5 PM) • Personal Training (All Day) • Yoga (12 PM, 7 PM)" },
    { day: "Friday", classes: "Strength Training (6 AM, 12 PM, 6 PM) • CrossFit (7 AM, 5 PM) • Yoga (7 PM)" },
    { day: "Saturday", classes: "All Programs Available (8 AM - 4 PM)" },
    { day: "Sunday", classes: "Yoga & Recovery (9 AM, 11 AM) • Open Gym (10 AM - 2 PM)" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Our <span className="text-primary">Programs</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Whether you're looking to build strength, improve endurance, or find balance, 
              we have a program designed to help you achieve your fitness goals.
            </p>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {programs.map((program, index) => (
              <div
                key={program.id}
                id={program.id}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center scroll-mt-24`}
              >
                <div className="lg:w-1/2">
                  <Card className="bg-card border-border overflow-hidden group">
                    <div className="relative h-96 overflow-hidden">
                      <img
                        src={program.image}
                        alt={program.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                    </div>
                  </Card>
                </div>

                <div className="lg:w-1/2 space-y-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                    <program.icon className="h-8 w-8 text-primary" />
                  </div>
                  
                  <h2 className="font-heading text-4xl font-bold">{program.title}</h2>
                  <p className="text-muted-foreground text-lg">{program.description}</p>

                  <div className="flex gap-6 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Zap className="h-5 w-5 text-primary" />
                      <span className="text-muted-foreground">{program.intensity}</span>
                    </div>
                  </div>

                  <Card className="bg-secondary border-border">
                    <CardContent className="p-6">
                      <h3 className="font-heading font-bold mb-4">What's Included:</h3>
                      <ul className="space-y-2">
                        {program.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="bg-primary/20 rounded-full p-1 mt-1">
                              <div className="bg-primary rounded-full w-2 h-2" />
                            </div>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>

                  <Link to="/membership">
                    <Button className="bg-gradient-primary hover:shadow-intense font-bold">
                      Get Started with This Program
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Class Schedule */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Class <span className="text-primary">Schedule</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Plan your week with our comprehensive class schedule
            </p>
          </div>

          <Card className="bg-card border-border max-w-5xl mx-auto">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {schedule.map((day, index) => (
                  <div
                    key={index}
                    className="p-6 hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                      <div className="md:w-32 font-heading font-bold text-primary">
                        {day.day}
                      </div>
                      <div className="flex-1 text-muted-foreground">
                        {day.classes}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-muted-foreground mt-8">
            *Schedule subject to change. Contact us for the most up-to-date class times.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Programs;
