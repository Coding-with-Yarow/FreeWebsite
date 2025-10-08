"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Sparkles, Heart, Users, Target, ArrowRight } from "lucide-react"

export default function HomePage() {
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

  return (
    <main>
      {/* Hero Section */}
      <section className="gradient-hero min-h-screen flex items-center justify-center pt-20 pb-16 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
            <Sparkles size={18} />
            <span className="text-sm font-medium">Join Our Mission Today</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100 text-balance">
            Join <span className="text-primary">Gunti-Nolol</span> — Empowering People, Creating Hope
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 leading-relaxed">
            Where compassion meets technology to transform lives and build stronger communities
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
              Get Started
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="py-20 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              We believe in creating lasting change through innovative programs and community engagement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-2 hover:border-primary transition-all duration-300 animate-on-scroll opacity-0">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Heart className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Compassion First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  We lead with empathy and understanding, ensuring every individual feels valued and supported in their
                  journey.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 animate-on-scroll opacity-0">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Users className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Community Building</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Strengthening bonds and creating networks of support that empower communities to thrive together.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-primary transition-all duration-300 animate-on-scroll opacity-0">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Target className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">Sustainable Impact</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Creating programs that deliver long-term results and transform lives for generations to come.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Inspiration in Action Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16 animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
              Inspiration in Action
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real stories of transformation and hope from our community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="group cursor-pointer animate-on-scroll opacity-0">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                <img
                  src="/community-education-program-children-learning.jpg"
                  alt="Education Program"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                Education for All
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Providing access to quality education and learning resources for underserved communities, opening doors
                to brighter futures.
              </p>
            </div>

            <div className="group cursor-pointer animate-on-scroll opacity-0">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                <img
                  src="/healthcare-volunteers-helping-community.jpg"
                  alt="Healthcare Initiative"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                Healthcare Access
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Bringing essential healthcare services to remote areas, ensuring everyone has access to medical care and
                wellness support.
              </p>
            </div>

            <div className="group cursor-pointer animate-on-scroll opacity-0">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                <img
                  src="/technology-training-workshop-people-computers.jpg"
                  alt="Technology Training"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                Digital Empowerment
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Teaching digital skills and providing technology access to bridge the digital divide and create new
                opportunities.
              </p>
            </div>

            <div className="group cursor-pointer animate-on-scroll opacity-0">
              <div className="relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                <img
                  src="/women-empowerment-group-meeting.jpg"
                  alt="Women Empowerment"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground group-hover:text-primary transition-colors">
                Women's Empowerment
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Supporting women through leadership training, entrepreneurship programs, and community networks for
                lasting change.
              </p>
            </div>
          </div>

          <div className="text-center animate-on-scroll opacity-0">
            <Link href="/stories">
              <Button size="lg" variant="outline" className="group bg-transparent">
                View All Stories
                <ArrowRight size={18} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="gradient-cta rounded-2xl p-12 md:p-16 text-center animate-on-scroll opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
              Ready to Make a Difference?
            </h2>
            <p className="text-lg text-foreground/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Join our community of changemakers and help us create a better tomorrow for everyone
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Join Now
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 bg-background hover:bg-background/90">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
