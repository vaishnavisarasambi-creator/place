"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { getCurrentAnalysis, getHistoryEntryById, HistoryEntry } from "@/lib/historyManager";
import { getCategoryLabel, SkillCategories } from "@/lib/skillExtractor";
import {
  Target,
  CheckCircle,
  Calendar,
  HelpCircle,
  Building2,
  Briefcase,
  TrendingUp,
  ArrowLeft,
  Download,
} from "lucide-react";
import Link from "next/link";

export default function ResultsPage() {
  const searchParams = useSearchParams();
  const [analysis, setAnalysis] = useState<HistoryEntry | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const historyId = searchParams.get("id");
    let entry: HistoryEntry | null = null;

    if (historyId) {
      entry = getHistoryEntryById(historyId);
    } else {
      entry = getCurrentAnalysis();
    }

    setAnalysis(entry);
    setLoading(false);
  }, [searchParams]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[hsl(245,58%,51%)] border-t-transparent" />
      </div>
    );
  }

  if (!analysis) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          No Analysis Found
        </h2>
        <p className="text-slate-600 mb-6">
          Analyze a job description to see results here.
        </p>
        <Link href="/dashboard/analyze">
          <Button className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]">
            Analyze JD
          </Button>
        </Link>
      </div>
    );
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-orange-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-green-100";
    if (score >= 60) return "bg-yellow-100";
    return "bg-orange-100";
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Link href="/dashboard/analyze">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back
              </Button>
            </Link>
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Analysis Results</h1>
          <div className="flex items-center gap-4 mt-2 text-slate-600">
            {analysis.company && (
              <span className="flex items-center gap-1">
                <Building2 className="h-4 w-4" />
                {analysis.company}
              </span>
            )}
            {analysis.role && (
              <span className="flex items-center gap-1">
                <Briefcase className="h-4 w-4" />
                {analysis.role}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div
            className={`px-6 py-3 rounded-xl ${getScoreBg(
              analysis.readinessScore
            )}`}
          >
            <p className="text-sm text-slate-600">Readiness Score</p>
            <p
              className={`text-3xl font-bold ${getScoreColor(
                analysis.readinessScore
              )}`}
            >
              {analysis.readinessScore}/100
            </p>
          </div>
        </div>
      </div>

      {/* Skills Extracted */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <Target className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            Key Skills Extracted
          </CardTitle>
        </CardHeader>
        <CardContent>
          {analysis.extractedSkills.allSkills.length === 0 ? (
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-600">
                No specific skills detected. Showing general fresher stack:
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <Badge
                  variant="secondary"
                  className="bg-[hsl(245,58%,51%)]/10 text-[hsl(245,58%,51%)]"
                >
                  DSA
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-[hsl(245,58%,51%)]/10 text-[hsl(245,58%,51%)]"
                >
                  OOP
                </Badge>
                <Badge
                  variant="secondary"
                  className="bg-[hsl(245,58%,51%)]/10 text-[hsl(245,58%,51%)]"
                >
                  Java/Python
                </Badge>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {(Object.keys(analysis.extractedSkills.categories) as Array<
                keyof SkillCategories
              >).map((category) => {
                const skills = analysis.extractedSkills.categories[category];
                if (skills.length === 0) return null;
                return (
                  <div key={category}>
                    <h4 className="text-sm font-medium text-slate-500 mb-2">
                      {getCategoryLabel(category)}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="bg-[hsl(245,58%,51%)]/10 text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)]/20"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preparation Checklist */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <CheckCircle className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            Round-wise Preparation Checklist
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {analysis.checklist.map((round) => (
              <div key={round.round} className="border rounded-xl p-4">
                <h4 className="font-semibold text-slate-900 mb-1">
                  {round.round}: {round.title}
                </h4>
                <ul className="space-y-2 mt-3">
                  {round.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Checkbox id={`${round.round}-${idx}`} />
                      <label
                        htmlFor={`${round.round}-${idx}`}
                        className="text-sm text-slate-600 cursor-pointer"
                      >
                        {item.text}
                      </label>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <Calendar className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            7-Day Preparation Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {analysis.plan.map((day) => (
              <div
                key={day.day}
                className="border rounded-xl p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="h-8 w-8 rounded-lg bg-[hsl(245,58%,51%)]/10 flex items-center justify-center">
                    <span className="text-sm font-bold text-[hsl(245,58%,51%)]">
                      D{day.day}
                    </span>
                  </div>
                  <h4 className="font-medium text-slate-900">{day.title}</h4>
                </div>
                <ul className="space-y-1">
                  {day.tasks.map((task, idx) => (
                    <li key={idx} className="text-sm text-slate-600 flex items-start gap-2">
                      <span className="text-[hsl(245,58%,51%)] mt-1">•</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Interview Questions */}
      <Card className="border-0 shadow-lg shadow-slate-200/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-slate-900">
            <HelpCircle className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            Likely Interview Questions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {analysis.questions.map((question, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl border border-slate-200/60 hover:bg-slate-50/50 transition-colors"
              >
                <div className="h-8 w-8 rounded-lg bg-[hsl(245,58%,51%)]/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-[hsl(245,58%,51%)]">
                    {idx + 1}
                  </span>
                </div>
                <p className="text-slate-700">{question}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex justify-center gap-4">
        <Link href="/dashboard/analyze">
          <Button
            variant="outline"
            className="border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
          >
            <TrendingUp className="mr-2 h-4 w-4" />
            Analyze Another JD
          </Button>
        </Link>
        <Link href="/dashboard/history">
          <Button className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]">
            <Calendar className="mr-2 h-4 w-4" />
            View History
          </Button>
        </Link>
      </div>
    </div>
  );
}
