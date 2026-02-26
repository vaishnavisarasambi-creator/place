"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const skillData = [
  { subject: "DSA", A: 75, fullMark: 100 },
  { subject: "System Design", A: 60, fullMark: 100 },
  { subject: "Communication", A: 80, fullMark: 100 },
  { subject: "Resume", A: 85, fullMark: 100 },
  { subject: "Aptitude", A: 70, fullMark: 100 },
];

const assessments = [
  {
    title: "DSA Mock Test",
    date: "Tomorrow",
    time: "10:00 AM",
  },
  {
    title: "System Design Review",
    date: "Wed",
    time: "2:00 PM",
  },
  {
    title: "HR Interview Prep",
    date: "Friday",
    time: "11:00 AM",
  },
];

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const activityDays = [true, true, true, false, true, false, false];

function CircularProgress({ value, max }: { value: number; max: number }) {
  const radius = 80;
  const strokeWidth = 12;
  const normalizedRadius = radius - strokeWidth / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (value / max) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg
        width={radius * 2}
        height={radius * 2}
        className="-rotate-90 transform"
      >
        <circle
          stroke="#e2e8f0"
          fill="transparent"
          strokeWidth={strokeWidth}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="hsl(245, 58%, 51%)"
          fill="transparent"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          r={normalizedRadius}
          cx={radius}
          cy={radius}
          style={{
            strokeDasharray: `${circumference} ${circumference}`,
            strokeDashoffset,
            transition: "stroke-dashoffset 1s ease-in-out",
          }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold text-slate-900">{value}</span>
        <span className="text-sm text-slate-500">/ {max}</span>
      </div>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Overall Readiness */}
        <Card className="border-0 shadow-lg shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-slate-900">Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center">
            <CircularProgress value={72} max={100} />
            <p className="mt-4 text-sm font-medium text-slate-600">
              Readiness Score
            </p>
          </CardContent>
        </Card>

        {/* Skill Breakdown */}
        <Card className="border-0 shadow-lg shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-slate-900">Skill Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={skillData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
                  <Radar
                    name="Skills"
                    dataKey="A"
                    stroke="hsl(245, 58%, 51%)"
                    fill="hsl(245, 58%, 51%)"
                    fillOpacity={0.3}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Continue Practice */}
        <Card className="border-0 shadow-lg shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-slate-900">Continue Practice</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <p className="text-lg font-semibold text-slate-900">
                  Dynamic Programming
                </p>
                <p className="text-sm text-slate-500">Last topic practiced</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Progress</span>
                  <span className="font-medium text-slate-900">3/10</span>
                </div>
                <Progress value={30} className="h-2" />
              </div>
              <Button className="w-full bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]">
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Goals */}
        <Card className="border-0 shadow-lg shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-slate-900">Weekly Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Problems Solved</span>
                  <span className="font-medium text-slate-900">
                    12/20 this week
                  </span>
                </div>
                <Progress value={60} className="h-2" />
              </div>
              <div className="flex justify-between pt-2">
                {days.map((day, index) => (
                  <div key={day} className="flex flex-col items-center gap-2">
                    <div
                      className={`h-8 w-8 rounded-full ${
                        activityDays[index]
                          ? "bg-[hsl(245,58%,51%)]"
                          : "bg-slate-200"
                      }`}
                    />
                    <span className="text-xs text-slate-500">{day}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Assessments */}
        <Card className="md:col-span-2 border-0 shadow-lg shadow-slate-200/50">
          <CardHeader>
            <CardTitle className="text-slate-900">
              Upcoming Assessments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {assessments.map((assessment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between rounded-xl border border-slate-200/60 p-4 hover:bg-slate-50/50 transition-colors"
                >
                  <div>
                    <p className="font-semibold text-slate-900">
                      {assessment.title}
                    </p>
                    <div className="mt-1 flex items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {assessment.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {assessment.time}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
                  >
                    Prepare
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
