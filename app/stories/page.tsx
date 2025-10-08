"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Quote } from "lucide-react"

export default function StoriesPage() {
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

  const stories = [
    {
      name: "Amina Hassan",
      role: "Education Program Graduate",
      image: "/young-african-woman-smiling-portrait.jpg",
      quote:
        "Gunti-Nolol's scholarship program changed my life. I'm now the first person in my family to attend university, and I'm studying to become a teacher so I can give back to my community.",
      impact: "Now pursuing a degree in Education",
    },
    {
      name: "Mohamed Ali",
      role: "Entrepreneur",
      image: "/african-man-entrepreneur-business-owner.jpg",
      quote:
        "The microloan and business training I received helped me start my own carpentry workshop. I now employ five people from my village and can provide for my family.",
      impact: "Created 5 jobs in his community",
    },
    {
      name: "Fatima Ibrahim",
      role: "Healthcare Beneficiary",
      image: "/african-woman-mother-with-child-smiling.jpg",
      quote:
        "When my daughter fell ill, the mobile clinic came to our village. The doctors saved her life. I am forever grateful to Gunti-Nolol for bringing healthcare to us.",
      impact: "Received life-saving medical care",
    },
    {
      name: "Ahmed Osman",
      role: "Digital Literacy Graduate",
      image: "/young-african-man-working-on-computer.jpg",
      quote:
        "Learning computer skills opened up a whole new world for me. I now work as a freelance graphic designer and can support my entire family from my laptop.",
      impact: "Earning 3x his previous income",
    },
    {
      name: "Halima Yusuf",
      role: "Women Empowerment Program",
      image: "/african-woman-leader-confident-portrait.jpg",
      quote:
        "The leadership training gave me the confidence to run for local council. I won, and now I represent my community and advocate for women's rights.",
      impact: "Elected to local government",
    },
    {
      name: "Ibrahim Abdi",
      role: "Sustainable Farming Program",
      image: "/african-farmer-in-field-with-crops.jpg",
      quote:
        "The new farming techniques I learned tripled my crop yield. My family now has enough food, and I can sell the surplus at the market.",
      impact: "Increased crop yield by 300%",
    },
  ]

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 text-balance">
            Stories of Hope
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 leading-relaxed">
            Real people, real transformations. Discover how Gunti-Nolol is changing lives one story at a time
          </p>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stories.map((story, index) => (
              <Card
                key={index}
                className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg animate-on-scroll opacity-0"
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                      src={story.image || "/placeholder.svg"}
                      alt={story.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <Quote className="text-primary mb-4" size={32} />
                    <p className="text-muted-foreground italic mb-6 leading-relaxed">"{story.quote}"</p>
                    <div className="border-t border-border pt-4">
                      <h3 className="text-lg font-semibold text-foreground">{story.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">{story.role}</p>
                      <p className="text-sm font-semibold text-primary">{story.impact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-4xl">
          <div className="gradient-cta rounded-2xl p-12 md:p-16 text-center animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Your Story Could Be Next
            </h2>
            <p className="text-lg text-foreground/80 mb-8 leading-relaxed">
              Join our programs and become part of a community that's creating positive change
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                Apply Now
              </button>
              <button className="px-8 py-3 bg-background text-foreground rounded-lg font-semibold hover:bg-background/90 transition-colors border-2 border-border">
                Share Your Story
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
