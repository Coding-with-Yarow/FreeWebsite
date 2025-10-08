"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GraduationCap, Heart, Laptop, Sprout, Users, Briefcase } from "lucide-react"

export default function ProgramsPage() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4")
            entry.target.classList.remove("opacity-0")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observerRef.current?.observe(el))

    return () => observerRef.current?.disconnect()
  }, [])

  const programs = [
    {
      icon: GraduationCap,
      title: "Education Initiative",
      description:
        "Comprehensive education programs providing scholarships, tutoring, and learning resources to students in underserved communities.",
      impact: "5,000+ students supported",
    },
    {
      icon: Heart,
      title: "Healthcare Outreach",
      description:
        "Mobile health clinics and wellness programs bringing essential medical services to remote and underserved areas.",
      impact: "10,000+ patients served",
    },
    {
      icon: Laptop,
      title: "Digital Literacy",
      description:
        "Technology training and computer access programs helping bridge the digital divide and create new opportunities.",
      impact: "3,000+ people trained",
    },
    {
      icon: Sprout,
      title: "Sustainable Agriculture",
      description:
        "Supporting local farmers with training, resources, and sustainable farming techniques for food security.",
      impact: "500+ farms supported",
    },
    {
      icon: Users,
      title: "Community Development",
      description:
        "Building strong communities through leadership training, infrastructure projects, and social programs.",
      impact: "50+ communities reached",
    },
    {
      icon: Briefcase,
      title: "Economic Empowerment",
      description:
        "Entrepreneurship training, microloans, and job placement services helping people achieve financial independence.",
      impact: "2,000+ entrepreneurs supported",
    },
  ]

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 text-balance">
            Our Programs
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 leading-relaxed">
            Comprehensive initiatives designed to create lasting change and empower communities across multiple sectors
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg animate-on-scroll opacity-0"
              >
                <CardContent className="p-8">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <program.icon className="text-primary" size={32} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{program.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{program.description}</p>
                  <div className="pt-4 border-t border-border">
                    <p className="text-sm font-semibold text-primary">{program.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl text-center animate-on-scroll opacity-0">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
            Want to Learn More About Our Programs?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Get in touch with us to discover how you can get involved or benefit from our initiatives
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90">
            Contact Us
          </Button>
        </div>
      </section>
    </main>
  )
}
