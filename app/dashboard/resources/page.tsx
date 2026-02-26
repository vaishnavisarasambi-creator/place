"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Video, FileText, ExternalLink } from "lucide-react";

const resources = [
  {
    category: "Study Materials",
    icon: BookOpen,
    items: [
      { title: "DSA Cheat Sheet", type: "PDF", size: "2.5 MB" },
      { title: "System Design Primer", type: "PDF", size: "5.1 MB" },
      { title: "Interview Questions 2024", type: "PDF", size: "1.8 MB" },
    ],
  },
  {
    category: "Video Tutorials",
    icon: Video,
    items: [
      { title: "Dynamic Programming Masterclass", duration: "3h 45m" },
      { title: "System Design Interview Guide", duration: "2h 30m" },
      { title: "Behavioral Interview Tips", duration: "1h 15m" },
    ],
  },
  {
    category: "Articles & Blogs",
    icon: FileText,
    items: [
      { title: "How to Ace Technical Interviews", readTime: "10 min read" },
      { title: "Resume Writing Best Practices", readTime: "8 min read" },
      { title: "Salary Negotiation Guide", readTime: "12 min read" },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resources.map((section) => (
          <Card
            key={section.category}
            className="border-0 shadow-lg shadow-slate-200/50"
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white">
                  <section.icon className="h-5 w-5" />
                </div>
                <CardTitle className="text-lg text-slate-900">
                  {section.category}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {section.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border border-slate-200/60 hover:bg-slate-50/50 transition-colors"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-900 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {"type" in item
                          ? `${item.type} • ${item.size}`
                          : "duration" in item
                          ? item.duration
                          : item.readTime}
                      </p>
                    </div>
                    <Button variant="ghost" size="sm" className="shrink-0">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900">
            Recommended Learning Path
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { step: 1, title: "Complete DSA Fundamentals", status: "done" },
              { step: 2, title: "Practice 50+ Problems", status: "in-progress" },
              { step: 3, title: "Learn System Design Basics", status: "pending" },
              { step: 4, title: "Mock Interviews", status: "pending" },
            ].map((item) => (
              <div
                key={item.step}
                className="flex items-center gap-4 p-4 rounded-xl border border-slate-200/60"
              >
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center font-semibold ${
                    item.status === "done"
                      ? "bg-green-100 text-green-600"
                      : item.status === "in-progress"
                      ? "bg-[hsl(245,58%,51%)] text-white"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {item.step}
                </div>
                <span
                  className={`font-medium ${
                    item.status === "pending"
                      ? "text-slate-400"
                      : "text-slate-900"
                  }`}
                >
                  {item.title}
                </span>
                {item.status === "done" && (
                  <span className="ml-auto text-sm text-green-600 font-medium">
                    Completed
                  </span>
                )}
                {item.status === "in-progress" && (
                  <span className="ml-auto text-sm text-[hsl(245,58%,51%)] font-medium">
                    In Progress
                  </span>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
