"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { stage3Questions } from "@/lib/dummy-data";
import {
  ArrowRight,
  Check,
  AlertTriangle,
  Clock,
  ShieldAlert,
  Trophy,
} from "lucide-react";

const TOTAL_TIME = 30 * 60; // 30 minutes in seconds

export default function MainAssessmentPage() {
  const { user, updateUser } = useUser();
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [violations, setViolations] = useState(0);
  const [showViolationWarning, setShowViolationWarning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [finalScore, setFinalScore] = useState(0);
  const [isVoided, setIsVoided] = useState(false);

  if (!user) {
    router.push("/login");
    return null;
  }

  const questions = stage3Questions;
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQ];

  // Timer
  useEffect(() => {
    if (isComplete || isVoided) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isComplete, isVoided]);

  // Tab visibility detection
  useEffect(() => {
    if (isComplete || isVoided) return;

    const handleVisibility = () => {
      if (document.hidden) {
        handleViolation();
      }
    };

    const handleBlur = () => {
      handleViolation();
    };

    document.addEventListener("visibilitychange", handleVisibility);
    window.addEventListener("blur", handleBlur);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      window.removeEventListener("blur", handleBlur);
    };
  }, [violations, isComplete, isVoided]);

  const handleViolation = useCallback(() => {
    setViolations((prev) => {
      const newCount = prev + 1;
      if (newCount >= 3) {
        voidAttempt();
        return newCount;
      }
      setShowViolationWarning(true);
      setTimeout(() => setShowViolationWarning(false), 4000);
      return newCount;
    });
  }, []);

  const voidAttempt = () => {
    const today = new Date();
    const nextRetake = new Date(today);
    nextRetake.setDate(nextRetake.getDate() + 14);

    setIsVoided(true);
    updateUser({
      violations: 3,
      isVoided: true,
      retakeCount: (user.retakeCount || 0) + 1,
      lastAttemptDate: today.toISOString().split("T")[0],
      nextRetakeDate: nextRetake.toISOString().split("T")[0],
      state: user.mainAssessmentScore ? user.state : "incomplete",
    });
  };

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex });
  };

  const handleNext = () => {
    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
    }
  };

  const handlePrev = () => {
    if (currentQ > 0) {
      setCurrentQ(currentQ - 1);
    }
  };

  const handleSubmit = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct++;
    });
    const score = Math.round((correct / totalQuestions) * 100);

    const today = new Date();
    const nextRetake = new Date(today);
    nextRetake.setDate(nextRetake.getDate() + 14);

    const newState = score >= 75 ? "job-ready" : "emerging";

    setFinalScore(score);
    setIsComplete(true);

    // We need to build the appropriate user data based on score
    if (newState === "job-ready") {
      updateUser({
        mainAssessmentScore: score,
        stage3Complete: true,
        violations: 0,
        isVoided: false,
        retakeCount: (user.retakeCount || 0) + 1,
        lastAttemptDate: today.toISOString().split("T")[0],
        nextRetakeDate: nextRetake.toISOString().split("T")[0],
        state: "job-ready",
        aiSummary: `${user.firstName} is a verified ${user.validatedLevel}-level ${user.track?.toLowerCase()} developer specializing in ${user.specialization}. Demonstrated strong technical capabilities across multiple domains with a score of ${score}% on the CredLane Main Assessment.`,
        strengths: [
          { name: "Core Framework Knowledge", score: Math.min(98, score + 8) },
          { name: "Problem Solving", score: Math.min(96, score + 5) },
          { name: "Code Architecture", score: Math.min(94, score + 2) },
          { name: "Best Practices", score: score },
        ],
        professionalSkills: [
          { name: "Technical Depth", score: Math.min(95, score + 4) },
          { name: "System Design", score: Math.max(60, score - 8) },
          { name: "Testing & QA", score: Math.max(55, score - 12) },
          { name: "DevOps", score: Math.max(50, score - 15) },
        ],
        softSkills: [
          { name: "Analytical Thinking", score: Math.min(95, score + 6) },
          { name: "Attention to Detail", score: Math.min(90, score + 3) },
          { name: "Time Management", score: Math.max(65, score - 5) },
        ],
        aiReport: {
          summary: `${user.firstName} demonstrated strong overall performance with a score of ${score}%. The results confirm a solid ${user.validatedLevel}-level proficiency with strengths in core frameworks and problem solving.`,
          sections: [
            {
              title: "Overall Performance",
              content: `Excellent performance with ${score}% accuracy. You showed strong technical depth across multiple assessment areas.`,
            },
            {
              title: "Key Strengths",
              content: "Your framework knowledge and problem-solving abilities are standout qualities. Clean code practices and architectural understanding were evident throughout.",
            },
            {
              title: "Growth Opportunities",
              content: "Consider deepening your knowledge in system design, DevOps practices, and advanced testing strategies to accelerate your path to senior level.",
            },
          ],
          resources: [
            {
              id: "r1",
              title: "Advanced System Design",
              description: "Master distributed systems, scalability patterns, and architecture decisions.",
              link: "#",
              category: "Architecture",
            },
            {
              id: "r2",
              title: "DevOps Fundamentals",
              description: "CI/CD pipelines, containerization, and infrastructure as code.",
              link: "#",
              category: "DevOps",
            },
          ],
        },
        offers: [],
        employerContacts: 0,
        recommendationsThisWeek: 0,
        profileViewsThisWeek: 0,
        searchAppearancesThisWeek: 0,
        minorAssessments: [
          {
            id: "ma_gen_1",
            title: "Advanced TypeScript",
            type: "language",
            estimatedTime: "8 mins",
            description: "Test your TypeScript expertise including generics, utility types, and advanced patterns.",
          },
          {
            id: "ma_gen_2",
            title: "API Security Best Practices",
            type: "specialization",
            estimatedTime: "10 mins",
            description: "Validate your knowledge of authentication, authorization, and API security patterns.",
          },
        ],
      });
    } else {
      updateUser({
        mainAssessmentScore: score,
        stage3Complete: true,
        violations: 0,
        isVoided: false,
        retakeCount: (user.retakeCount || 0) + 1,
        lastAttemptDate: today.toISOString().split("T")[0],
        nextRetakeDate: nextRetake.toISOString().split("T")[0],
        state: "emerging",
        strengths: [
          { name: "Fundamentals", score: Math.min(85, score + 15) },
          { name: "Syntax & Basics", score: Math.min(80, score + 10) },
          { name: "Problem Solving", score: score },
          { name: "Framework Basics", score: Math.max(40, score - 5) },
        ],
        professionalSkills: [
          { name: "Technical Depth", score: Math.max(35, score - 10) },
          { name: "System Design", score: Math.max(30, score - 20) },
          { name: "Code Quality", score: Math.max(40, score - 8) },
          { name: "Testing", score: Math.max(30, score - 15) },
        ],
        softSkills: [
          { name: "Problem Solving", score: Math.max(50, score) },
          { name: "Time Management", score: Math.max(45, score - 10) },
          { name: "Attention to Detail", score: Math.max(40, score - 12) },
        ],
        aiReport: {
          summary: `${user.firstName} shows solid foundational knowledge with a score of ${score}%. There are clear areas for improvement that, once addressed, will significantly boost overall readiness.`,
          sections: [
            {
              title: "Core Strengths",
              content: "Your fundamental understanding of core concepts is solid. Basic syntax and framework knowledge are at a good level.",
            },
            {
              title: "Areas for Improvement",
              content: "System design, advanced patterns, and testing strategies need focused attention. Consider deepening your knowledge in these areas before your next attempt.",
            },
            {
              title: "Recommended Focus",
              content: "Prioritize learning advanced concepts in your specialization, practice system design, and build projects that challenge your current skill boundaries.",
            },
          ],
          resources: [
            {
              id: "r3",
              title: "Core Concepts Deep Dive",
              description: "Strengthen your foundation with comprehensive tutorials and exercises.",
              link: "#",
              category: "Fundamentals",
            },
            {
              id: "r4",
              title: "Practice Projects",
              description: "Build real-world projects to apply and reinforce your learning.",
              link: "#",
              category: "Practice",
            },
          ],
        },
        minorAssessments: [
          {
            id: "ma_gen_3",
            title: "JavaScript Essentials",
            type: "language",
            estimatedTime: "7 mins",
            description: "Review your core JavaScript knowledge including closures, promises, and ES6+ features.",
          },
          {
            id: "ma_gen_4",
            title: "Problem Solving Fundamentals",
            type: "soft-skill",
            estimatedTime: "8 mins",
            description: "Test your analytical thinking and algorithmic problem-solving approach.",
          },
        ],
      });
    }
  };

  // ── Voided screen ─────────────────────────────────────────
  if (isVoided) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4">
        <div className="w-full max-w-md animate-slide-up card-elevated p-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
            <ShieldAlert size={32} className="text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Attempt Voided</h2>
          <p className="mt-2 text-slate-500">
            Your assessment was voided due to 3 violations. A 14-day retake gate has been applied.
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="btn-primary mt-8 w-full py-3 text-sm"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ── Completion screen ─────────────────────────────────────
  if (isComplete) {
    const isJobReady = finalScore >= 75;
    return (
      <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4">
        <div className="w-full max-w-md animate-slide-up card-elevated p-8 text-center">
          <div
            className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${
              isJobReady ? "bg-emerald-100" : "bg-amber-100"
            }`}
          >
            {isJobReady ? (
              <Trophy size={32} className="text-emerald-600" />
            ) : (
              <AlertTriangle size={32} className="text-amber-600" />
            )}
          </div>
          <h2 className="text-2xl font-bold text-slate-900">
            {isJobReady ? "Congratulations!" : "Assessment Complete"}
          </h2>
          <div className="mt-4">
            <div className="inline-block rounded-2xl bg-surface-50 px-8 py-4">
              <div className="text-4xl font-bold text-slate-900">{finalScore}%</div>
              <div className="mt-1 text-sm text-slate-500">Your Score</div>
            </div>
          </div>
          <div className="mt-4">
            <span
              className={`inline-block rounded-full px-4 py-1.5 text-sm font-bold ${
                isJobReady
                  ? "bg-emerald-100 text-emerald-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {isJobReady ? "Job Ready" : "Emerging"}
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            {isJobReady
              ? "You've earned your verified profile! Employers can now discover you."
              : "You're on the right track. Review your AI report and use the recommended resources to improve."}
          </p>
          <button
            onClick={() => router.push("/dashboard")}
            className="btn-primary mt-8 w-full py-3 text-sm"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  // ── Assessment UI ─────────────────────────────────────────
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="min-h-screen bg-surface-50">
      {/* Violation warning overlay */}
      {showViolationWarning && (
        <div className="fixed inset-x-0 top-0 z-50 animate-fade-in">
          <div className="mx-auto max-w-lg px-4 pt-4">
            <div className="flex items-center gap-3 rounded-xl border border-red-200/60 bg-red-50/90 p-4 shadow-elevated backdrop-blur-sm">
              <AlertTriangle size={20} className="text-red-500" />
              <div>
                <p className="text-sm font-semibold text-red-800">
                  Violation {violations}/3 Detected
                </p>
                <p className="text-xs text-red-600">
                  {3 - violations} more violations will void this attempt.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Top bar */}
      <div className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600">
              Q {currentQ + 1}/{totalQuestions}
            </span>
            <span className="text-xs text-slate-400">
              {answeredCount}/{totalQuestions} answered
            </span>
          </div>
          <div className="flex items-center gap-4">
            {violations > 0 && (
              <span className="flex items-center gap-1 rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700">
                <AlertTriangle size={12} />
                {violations}/3
              </span>
            )}
            <div
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-mono font-bold ${
                timeLeft < 300
                  ? "bg-red-100 text-red-700"
                  : timeLeft < 600
                  ? "bg-amber-100 text-amber-700"
                  : "bg-slate-100 text-slate-700"
              }`}
            >
              <Clock size={14} />
              {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
            </div>
          </div>
        </div>
        {/* Progress */}
        <div className="h-1 bg-slate-100/60">
          <div
            className="h-full bg-gradient-to-r from-brand-600 to-brand-500 transition-all duration-300"
            style={{ width: `${((currentQ + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="mx-auto max-w-2xl px-4 py-8">
        <div className="animate-fade-in card-elevated p-8">
          <h2 className="mb-6 text-lg font-bold text-slate-900">{currentQuestion.question}</h2>
          <div className="space-y-3">
            {currentQuestion.options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm transition ${
                  answers[currentQuestion.id] === i
                    ? "border-brand-500 bg-brand-50 text-brand-700"
                    : "border-slate-200 text-slate-600 hover:border-brand-200"
                }`}
              >
                <div
                  className={`flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                    answers[currentQuestion.id] === i
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-slate-300 text-slate-400"
                  }`}
                >
                  {answers[currentQuestion.id] === i ? (
                    <Check size={12} />
                  ) : (
                    String.fromCharCode(65 + i)
                  )}
                </div>
                {option}
              </button>
            ))}
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={currentQ === 0}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>
            <div className="flex gap-3">
              {currentQ === totalQuestions - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="flex items-center gap-2 rounded-2xl bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 hover:shadow-md"
                >
                  Submit Assessment
                  <Check size={16} />
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="btn-primary flex items-center gap-2 px-6 py-2.5 text-sm"
                >
                  Next
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question navigator */}
        <div className="mt-6 glass-card rounded-xl p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Question Navigator
          </p>
          <div className="flex flex-wrap gap-2">
            {questions.map((q, i) => (
              <button
                key={q.id}
                onClick={() => setCurrentQ(i)}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold transition ${
                  i === currentQ
                    ? "bg-brand-600 text-white"
                    : answers[q.id] !== undefined
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-slate-100 text-slate-400 hover:bg-slate-200"
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
