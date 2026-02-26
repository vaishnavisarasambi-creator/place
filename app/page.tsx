"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Code2, Video, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Code2,
    title: "Practice Problems",
    description: "Solve coding challenges across DSA, algorithms, and more.",
  },
  {
    icon: Video,
    title: "Mock Interviews",
    description: "Simulate real interviews with AI-powered feedback.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description: "Monitor your growth with detailed analytics and insights.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-purple-50/30">
      {/* Hero Section */}
      <section className="relative px-6 pt-20 pb-16 lg:px-8 lg:pt-32 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Ace Your{" "}
            <span className="bg-gradient-to-r from-[hsl(245,58%,51%)] to-purple-600 bg-clip-text text-transparent">
              Placement
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-slate-600 sm:text-xl">
            Practice, assess, and prepare for your dream job
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Link href="/dashboard">
              <Button
                size="lg"
                className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)] text-white px-8 py-6 text-lg rounded-full shadow-lg shadow-indigo-500/25 transition-all hover:shadow-xl hover:shadow-indigo-500/30"
              >
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 md:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group border-0 bg-white/70 backdrop-blur-sm shadow-lg shadow-slate-200/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
              >
                <CardContent className="p-8">
                  <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 text-white shadow-lg shadow-indigo-500/25 group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/60 mt-16">
        <div className="mx-auto max-w-6xl px-6 py-8 lg:px-8">
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} Placement Prep. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
