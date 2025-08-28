// Pricing Component
// Generated: 2025-08-28T11:49:41.555Z
// Template: pricing-c001
// Context: Homepage
// Position: pages.0.sections.4

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Star, Zap } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const plans = [
    {
      name: "Flex Space",
      description: "Perfect for freelancers and small teams",
      price: "$299",
      period: "/month",
      badge: null,
      features: [
        "Up to 5 team members",
        "Hot desk access",
        "Meeting room (4 hours/month)",
        "High-speed WiFi",
        "Coffee & refreshments",
        "24/7 secure access",
        "Printing & scanning"
      ],
      cta: "Book Your Space",
      popular: false
    },
    {
      name: "Team Hub",
      description: "Best for growing teams and established businesses",
      price: "$899",
      period: "/month",
      badge: "Most Popular",
      features: [
        "Up to 15 team members",
        "Dedicated team area",
        "Meeting rooms (20 hours/month)",
        "Private phone booths",
        "Premium collaboration tools",
        "Event space access",
        "Administrative support",
        "Custom branding options"
      ],
      cta: "Schedule Tour",
      popular: true
    },
    {
      name: "Enterprise Suite",
      description: "For large organizations with custom workspace needs",
      price: "Custom",
      period: "",
      badge: "Contact Us",
      features: [
        "Unlimited team members",
        "Private office suites",
        "Unlimited meeting rooms",
        "Dedicated reception",
        "Custom workspace design",
        "IT support & setup",
        "Catering services",
        "Flexible lease terms"
      ],
      cta: "Discuss Requirements",
      popular: false
    }
  ]

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2">
            Workspace Solutions
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Flexible Workspace
            <span className="block bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Pricing Plans
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Choose the perfect workspace solution for your team. All plans include premium amenities, 
            flexible terms, and our commitment to your productivity.
          </p>
          
          {/* Billing Toggle */}
          <div className="inline-flex items-center p-1 bg-muted rounded-lg">
            <button className="px-4 py-2 text-sm font-medium bg-background text-foreground rounded-md shadow-sm">
              Monthly
            </button>
            <button className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Annual
              <Badge variant="secondary" className="ml-2 text-xs">
                Save 15%
              </Badge>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index}
              className={cn(
                "relative overflow-hidden transition-all duration-300 hover:shadow-lg",
                plan.popular 
                  ? "border-primary/50 shadow-lg shadow-primary/10 scale-105" 
                  : "border-border/50 hover:border-primary/20"
              )}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    <Star className="size-3 mr-1" />
                    {plan.badge}
                  </Badge>
                </div>
              )}

              {/* Background Gradient */}
              {plan.popular && (
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
              )}

              <CardHeader className="relative text-center pb-8">
                {plan.badge && !plan.popular && (
                  <Badge variant="outline" className="mb-4 mx-auto w-fit">
                    {plan.badge}
                  </Badge>
                )}
                
                <CardTitle className="text-2xl mb-2">{plan.name}</CardTitle>
                <CardDescription className="text-base mb-6">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-end justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && (
                    <span className="text-muted-foreground mb-1">{plan.period}</span>
                  )}
                </div>
              </CardHeader>

              <CardContent className="relative space-y-6">
                {/* Features List */}
                <ul className="space-y-3">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <div className="size-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Check className="size-3 text-primary" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <Button 
                  className={cn(
                    "w-full text-base py-6",
                    plan.popular 
                      ? "bg-primary hover:bg-primary/90" 
                      : ""
                  )}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.popular && <Zap className="size-4 mr-2" />}
                  {plan.cta}
                </Button>

                {plan.name === "Team Hub" && (
                  <p className="text-center text-sm text-muted-foreground">
                    Free workspace tour • No commitment required
                  </p>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="text-center mt-16 max-w-2xl mx-auto">
          <h3 className="text-xl font-semibold mb-4">
            Need a custom workspace solution?
          </h3>
          <p className="text-muted-foreground mb-6">
            We create tailored workspace environments for organizations with unique requirements. 
            Let's design the perfect collaborative space for your team's success.
          </p>
          <Button variant="outline" size="lg">
            Consult Our Experts
          </Button>
        </div>
      </div>
    </section>
  )
}