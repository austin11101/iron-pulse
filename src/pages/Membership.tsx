import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Membership = () => {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "per month",
      description: "Perfect for getting started on your fitness journey",
      features: [
        "Access to gym facilities",
        "Basic cardio & strength equipment",
        "Locker room access",
        "Member app & workout tracking",
        "Open gym access during all hours",
      ],
      cta: "Get Started",
      highlighted: false,
    },
    {
      name: "Standard",
      price: "$59",
      period: "per month",
      description: "Our most popular plan for serious fitness enthusiasts",
      features: [
        "Everything in Basic",
        "Unlimited group classes",
        "Access to all training programs",
        "Priority equipment reservation",
        "Nutrition consultation (monthly)",
        "Guest pass (2 per month)",
        "Towel service",
      ],
      cta: "Most Popular",
      highlighted: true,
    },
    {
      name: "Premium",
      price: "$99",
      period: "per month",
      description: "Complete fitness experience with personal training",
      features: [
        "Everything in Standard",
        "4 personal training sessions/month",
        "Customized workout & meal plans",
        "Body composition analysis",
        "Priority class booking",
        "Unlimited guest passes",
        "Exclusive member events",
        "Massage therapy discount (20%)",
      ],
      cta: "Go Premium",
      highlighted: false,
    },
  ];

  const benefits = [
    "No enrollment fees for first-time members",
    "Cancel anytime with 30-day notice",
    "Freeze membership up to 3 months/year",
    "Access to all IronPulse locations",
    "Member discounts on supplements & apparel",
    "Free fitness assessment",
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Choose Your <span className="text-primary">Membership</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Select the plan that fits your goals and budget. All memberships include 
              access to our world-class facilities and supportive community.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plans.map((plan, index) => (
              <Card
                key={index}
                className={`relative ${
                  plan.highlighted
                    ? "bg-card border-primary border-2 shadow-intense scale-105 z-10"
                    : "bg-card border-border"
                } transition-all duration-300 hover:scale-105`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-primary px-4 py-1 rounded-full">
                    <span className="text-sm font-bold text-primary-foreground flex items-center gap-1">
                      <Star className="h-4 w-4 fill-current" />
                      Most Popular
                    </span>
                  </div>
                )}

                <CardContent className="p-8">
                  <h3 className="font-heading text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6 min-h-[40px]">{plan.description}</p>

                  <div className="mb-6">
                    <div className="flex items-end gap-2">
                      <span className="font-heading text-5xl font-bold text-primary">{plan.price}</span>
                      <span className="text-muted-foreground mb-2">{plan.period}</span>
                    </div>
                  </div>

                  <Link to="/contact">
                    <Button
                      className={`w-full mb-6 font-bold ${
                        plan.highlighted
                          ? "bg-gradient-primary hover:shadow-intense"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      {plan.cta}
                    </Button>
                  </Link>

                  <ul className="space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                          <Check className="h-4 w-4 text-primary" />
                        </div>
                        <span className="text-muted-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
                Membership <span className="text-primary">Benefits</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                All plans include these amazing perks
              </p>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="bg-primary/20 rounded-full p-1 mt-0.5">
                        <Check className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-heading text-4xl font-bold mb-12 text-center">
              Frequently Asked <span className="text-primary">Questions</span>
            </h2>

            <div className="space-y-6">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold mb-2">Can I upgrade or downgrade my plan?</h3>
                  <p className="text-muted-foreground">
                    Yes! You can change your membership plan at any time. Upgrades take effect immediately, 
                    while downgrades take effect at the start of your next billing cycle.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold mb-2">Is there a contract or commitment?</h3>
                  <p className="text-muted-foreground">
                    No long-term contracts required! All our plans are month-to-month. You can cancel 
                    anytime with a 30-day notice.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold mb-2">Do you offer day passes or trial memberships?</h3>
                  <p className="text-muted-foreground">
                    Yes! We offer a free 7-day trial for first-time visitors. Contact us to schedule your 
                    trial and tour our facilities.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold mb-2">What payment methods do you accept?</h3>
                  <p className="text-muted-foreground">
                    We accept all major credit cards, debit cards, and ACH bank transfers. Payments are 
                    processed automatically on the 1st of each month.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <p className="text-muted-foreground mb-6">Have more questions?</p>
              <Link to="/contact">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-dark">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-primary border-0 max-w-4xl mx-auto">
            <CardContent className="p-12 text-center">
              <h2 className="font-heading text-4xl md:text-5xl font-bold mb-6 text-primary-foreground">
                Ready to Transform Your Life?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Join IronPulse Fitness today and start your journey to a stronger, healthier you.
              </p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold">
                  Sign Up Now
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Membership;
