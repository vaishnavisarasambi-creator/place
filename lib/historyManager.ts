import { AnalysisResult } from "./analysisEngine";

export interface HistoryEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: AnalysisResult["extractedSkills"];
  plan: AnalysisResult["plan"];
  checklist: AnalysisResult["checklist"];
  questions: string[];
  readinessScore: number;
}

const STORAGE_KEY = "placement_prep_history";
const CURRENT_ANALYSIS_KEY = "placement_prep_current_analysis";

export function saveAnalysis(
  company: string,
  role: string,
  jdText: string,
  analysis: AnalysisResult
): HistoryEntry {
  const entry: HistoryEntry = {
    id: generateId(),
    createdAt: new Date().toISOString(),
    company,
    role,
    jdText,
    extractedSkills: analysis.extractedSkills,
    plan: analysis.plan,
    checklist: analysis.checklist,
    questions: analysis.questions,
    readinessScore: analysis.readinessScore,
  };

  // Save to history
  const history = getHistory();
  history.unshift(entry); // Add to beginning
  
  // Keep only last 50 entries
  if (history.length > 50) {
    history.pop();
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  
  // Also save as current analysis
  localStorage.setItem(CURRENT_ANALYSIS_KEY, JSON.stringify(entry));
  
  return entry;
}

export function getHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function getCurrentAnalysis(): HistoryEntry | null {
  if (typeof window === "undefined") return null;
  
  try {
    const stored = localStorage.getItem(CURRENT_ANALYSIS_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function getHistoryEntryById(id: string): HistoryEntry | null {
  const history = getHistory();
  return history.find((entry) => entry.id === id) || null;
}

export function deleteHistoryEntry(id: string): boolean {
  const history = getHistory();
  const filtered = history.filter((entry) => entry.id !== id);
  
  if (filtered.length === history.length) {
    return false; // Not found
  }
  
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return true;
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}

export function setCurrentAnalysis(entry: HistoryEntry): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CURRENT_ANALYSIS_KEY, JSON.stringify(entry));
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}
