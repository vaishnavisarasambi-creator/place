"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  getHistory,
  deleteHistoryEntry,
  clearHistory,
  formatDate,
  formatTime,
  HistoryEntry,
  setCurrentAnalysis,
} from "@/lib/historyManager";
import {
  Calendar,
  Building2,
  Briefcase,
  TrendingUp,
  Trash2,
  ExternalLink,
  History,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setHistory(getHistory());
  }, []);

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this entry?")) {
      deleteHistoryEntry(id);
      setHistory(getHistory());
    }
  };

  const handleClearAll = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  const handleViewResults = (entry: HistoryEntry) => {
    setCurrentAnalysis(entry);
    router.push(`/dashboard/results?id=${entry.id}`);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600 bg-green-100";
    if (score >= 60) return "text-yellow-600 bg-yellow-100";
    return "text-orange-600 bg-orange-100";
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[hsl(245,58%,51%)] border-t-transparent" />
      </div>
    );
  }

  if (history.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-16">
        <div className="h-20 w-20 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-6">
          <History className="h-10 w-10 text-slate-400" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          No History Yet
        </h2>
        <p className="text-slate-600 mb-6">
          Analyze your first job description to see it here. Your analysis
          history will be saved locally.
        </p>
        <Link href="/dashboard/analyze">
          <Button className="bg-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,45%)]">
            <TrendingUp className="mr-2 h-4 w-4" />
            Analyze JD
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Analysis History</h1>
          <p className="text-slate-600 mt-1">
            {history.length} {history.length === 1 ? "entry" : "entries"} saved
            locally
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/dashboard/analyze">
            <Button
              variant="outline"
              className="border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
            >
              <TrendingUp className="mr-2 h-4 w-4" />
              New Analysis
            </Button>
          </Link>
          <Button variant="outline" onClick={handleClearAll}>
            <Trash2 className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {history.map((entry) => (
          <Card
            key={entry.id}
            className="border-0 shadow-lg shadow-slate-200/50 hover:shadow-xl transition-shadow"
          >
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                {/* Score */}
                <div
                  className={`px-4 py-2 rounded-lg text-center min-w-[80px] ${getScoreColor(
                    entry.readinessScore
                  )}`}
                >
                  <p className="text-2xl font-bold">{entry.readinessScore}</p>
                  <p className="text-xs">/100</p>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {entry.company && (
                      <span className="flex items-center gap-1 text-slate-900 font-medium">
                        <Building2 className="h-4 w-4" />
                        {entry.company}
                      </span>
                    )}
                    {entry.role && (
                      <>
                        <span className="text-slate-400">•</span>
                        <span className="flex items-center gap-1 text-slate-700">
                          <Briefcase className="h-4 w-4" />
                          {entry.role}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                    <Calendar className="h-4 w-4" />
                    {formatDate(entry.createdAt)} at {formatTime(entry.createdAt)}
                  </div>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {entry.extractedSkills.allSkills.slice(0, 5).map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                    {entry.extractedSkills.allSkills.length > 5 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-slate-100 text-slate-600">
                        +{entry.extractedSkills.allSkills.length - 5} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewResults(entry)}
                    className="border-[hsl(245,58%,51%)] text-[hsl(245,58%,51%)] hover:bg-[hsl(245,58%,51%)] hover:text-white"
                  >
                    <ExternalLink className="mr-1 h-4 w-4" />
                    View
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(entry.id)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Info Card */}
      <Card className="border-0 shadow-lg shadow-slate-200/50 bg-gradient-to-r from-[hsl(245,58%,51%)]/5 to-purple-600/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="h-10 w-10 rounded-lg bg-[hsl(245,58%,51%)]/10 flex items-center justify-center shrink-0">
              <AlertCircle className="h-5 w-5 text-[hsl(245,58%,51%)]" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">
                Data Stored Locally
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Your analysis history is stored in your browser&apos;s localStorage.
                It will persist across sessions but will be cleared if you clear
                your browser data.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
