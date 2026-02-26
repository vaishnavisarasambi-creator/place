"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { User, Mail, Award, Target, Edit3 } from "lucide-react";

const stats = [
  { label: "Problems Solved", value: 156, icon: Target, color: "bg-blue-500" },
  { label: "Assessments Taken", value: 12, icon: Award, color: "bg-purple-500" },
  { label: "Current Streak", value: 15, icon: Award, color: "bg-orange-500" },
  { label: "Rank", value: "#2,450", icon: Award, color: "bg-green-500" },
];

const skills = [
  { name: "Data Structures", level: 85 },
  { name: "Algorithms", level: 78 },
  { name: "System Design", level: 65 },
  { name: "Communication", level: 90 },
  { name: "Problem Solving", level: 82 },
];

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardContent className="p-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="h-24 w-24 rounded-full bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-indigo-500/25">
              U
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-slate-900">User Name</h2>
              <div className="flex items-center justify-center md:justify-start gap-2 mt-2 text-slate-500">
                <Mail className="h-4 w-4" />
                <span>user@example.com</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2 mt-1 text-slate-500">
                <User className="h-4 w-4" />
                <span>Computer Science Student</span>
              </div>
            </div>
            <Button
              variant="outline"
              className="border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
            >
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card
            key={stat.label}
            className="border-0 shadow-lg shadow-slate-200/50"
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div
                  className={`h-12 w-12 rounded-xl ${stat.color} flex items-center justify-center text-white`}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Skills */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900">Skills & Expertise</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {skills.map((skill) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium text-slate-900">
                    {skill.name}
                  </span>
                  <span className="text-sm text-slate-500">{skill.level}%</span>
                </div>
                <Progress value={skill.level} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900">Recent Achievements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { title: "7-Day Streak", desc: "Practiced for 7 days straight", date: "2 days ago" },
              { title: "Problem Solver", desc: "Solved 100 problems", date: "1 week ago" },
              { title: "Mock Master", desc: "Completed 10 mock interviews", date: "2 weeks ago" },
            ].map((achievement, index) => (
              <div
                key={index}
                className="p-4 rounded-xl border border-slate-200/60 bg-gradient-to-br from-[hsl(245,58%,51%)]/5 to-purple-600/5"
              >
                <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-[hsl(245,58%,51%)] to-purple-600 flex items-center justify-center text-white mb-3">
                  <Award className="h-5 w-5" />
                </div>
                <h4 className="font-semibold text-slate-900">
                  {achievement.title}
                </h4>
                <p className="text-sm text-slate-500 mt-1">
                  {achievement.desc}
                </p>
                <p className="text-xs text-slate-400 mt-2">{achievement.date}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
