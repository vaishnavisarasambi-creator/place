"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, CheckCircle, AlertCircle } from "lucide-react";

const upcomingAssessments = [
  {
    title: "DSA Mock Test",
    date: "Tomorrow",
    time: "10:00 AM",
    duration: "90 min",
    status: "upcoming",
  },
  {
    title: "System Design Review",
    date: "Wed",
    time: "2:00 PM",
    duration: "60 min",
    status: "upcoming",
  },
  {
    title: "HR Interview Prep",
    date: "Friday",
    time: "11:00 AM",
    duration: "45 min",
    status: "upcoming",
  },
];

const completedAssessments = [
  {
    title: "Aptitude Test",
    date: "Last week",
    score: "85/100",
    status: "completed",
  },
  {
    title: "Coding Challenge",
    date: "2 weeks ago",
    score: "92/100",
    status: "completed",
  },
];

export default function AssessmentsPage() {
  return (
    <div className="space-y-6">
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            Upcoming Assessments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingAssessments.map((assessment, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200/60 hover:bg-slate-50/50 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-[hsl(245,58%,51%)]/10 to-purple-600/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-[hsl(245,58%,51%)]" />
                  </div>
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
                      <span className="text-slate-400">
                        {assessment.duration}
                      </span>
                    </div>
                  </div>
                </div>
                <Button className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]">
                  Start
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="text-slate-900 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Completed Assessments
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {completedAssessments.map((assessment, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200/60 bg-slate-50/30"
              >
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">
                      {assessment.title}
                    </p>
                    <p className="text-sm text-slate-500">{assessment.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-[hsl(245,58%,51%)]">
                    {assessment.score}
                  </span>
                  <Button variant="outline" size="sm">
                    Review
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
