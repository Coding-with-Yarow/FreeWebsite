"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Users, Heart, GraduationCap, TrendingUp } from "lucide-react"

export default function ImpactPage() {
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

  const stats = [
    {
      icon: Users,
      number: "20,000+",
      label: "Lives Impacted",
      description: "Individuals directly benefited from our programs",
    },
    {
      icon: Heart,
      number: "50+",
      label: "Communities Served",
      description: "Villages and neighborhoods transformed",
    },
    {
      icon: GraduationCap,
      number: "5,000+",
      label: "Students Educated",
      description: "Young minds empowered through education",
    },
    {
      icon: TrendingUp,
      number: "95%",
      label: "Success Rate",
      description: "Program participants achieving their goals",
    },
  ]

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 text-balance">
            Our Impact
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 leading-relaxed">
            Measuring the difference we make in communities and individual lives through data-driven results
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 animate-on-scroll opacity-0"
              >
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="text-primary" size={32} />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <h3 className="text-lg font-semibold mb-2 text-foreground">{stat.label}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Impact Highlights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Key achievements and milestones from our ongoing work
            </p>
          </div>

          <div className="space-y-8">
            <Card className="animate-on-scroll opacity-0">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">Education Transformation</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Our education programs have helped over 5,000 students gain access to quality learning resources.
                      85% of program participants showed improved academic performance within the first year.
                    </p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>500+ scholarships awarded</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>20 schools renovated and equipped</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>100+ teachers trained in modern pedagogy</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                    <img
                      src="/happy-students-in-classroom-learning.jpg"
                      alt="Education Impact"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-on-scroll opacity-0">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="order-2 md:order-1 relative overflow-hidden rounded-xl aspect-[4/3]">
                    <img
                      src="/healthcare-workers-helping-patients.jpg"
                      alt="Healthcare Impact"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="order-1 md:order-2">
                    <h3 className="text-2xl font-bold text-foreground mb-4">Healthcare Revolution</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Through our mobile health clinics and wellness programs, we've provided essential medical services
                      to over 10,000 patients in remote areas, reducing preventable diseases by 60%.
                    </p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>15 mobile clinics operating daily</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>50+ healthcare professionals trained</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>1,000+ emergency interventions</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-on-scroll opacity-0">
              <CardContent className="p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-4">Economic Empowerment</h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Our entrepreneurship and job training programs have helped 2,000+ individuals start their own
                      businesses or secure stable employment, lifting entire families out of poverty.
                    </p>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>$500,000+ in microloans distributed</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>75% business survival rate after 2 years</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Average income increase of 150%</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
                    <img
                      src="/small-business-owner-entrepreneur-success.jpg"
                      alt="Economic Impact"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
