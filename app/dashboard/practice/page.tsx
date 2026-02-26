"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, Play, BookOpen, Trophy } from "lucide-react";

const practiceTopics = [
  { name: "Arrays & Strings", problems: 45, completed: 23, icon: Code2 },
  { name: "Dynamic Programming", problems: 30, completed: 8, icon: Trophy },
  { name: "Trees & Graphs", problems: 35, completed: 12, icon: BookOpen },
  { name: "System Design", problems: 20, completed: 5, icon: Code2 },
];

export default function PracticePage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {practiceTopics.map((topic) => (
          <Card
            key={topic.name}
            className="border-0 shadow-lg shadow-slate-200/50 hover:shadow-xl transition-shadow"
          >
            <CardHeader className="pb-4">
              <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white mb-4">
                <topic.icon className="h-6 w-6" />
              </div>
              <CardTitle className="text-lg text-slate-900">
                {topic.name}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-medium text-slate-900">
                    {topic.completed}/{topic.problems}
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-[hsl(245,58%,51%)] rounded-full transition-all"
                    style={{
                      width: `${(topic.completed / topic.problems) * 100}%`,
                    }}
                  />
                </div>
                <Button
                  variant="outline"
                  className="w-full mt-4 border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Start Practice
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900">Recommended Problems</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              "Two Sum - Easy",
              "Longest Substring Without Repeating Characters - Medium",
              "Merge k Sorted Lists - Hard",
              "LRU Cache - Medium",
            ].map((problem, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200/60 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-600 font-semibold">
                    {index + 1}
                  </div>
                  <span className="font-medium text-slate-900">{problem}</span>
                </div>
                <Button
                  size="sm"
                  className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]"
                >
                  Solve
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
