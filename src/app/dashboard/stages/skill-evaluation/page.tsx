"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { stage2Questions } from "@/lib/dummy-data";
import { ExperienceLevel } from "@/lib/types";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
} from "lucide-react";

export default function SkillEvaluationPage() {
  const { user, updateUser } = useUser();
  const router = useRouter();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [validatedLevel, setValidatedLevel] = useState<ExperienceLevel | null>(null);
  const [matchesClaim, setMatchesClaim] = useState(false);

  if (!user) {
    router.push("/login");
    return null;
  }

  if (!user.stage1Complete) {
    router.push("/dashboard");
    return null;
  }

  const questions = stage2Questions;
  const totalQuestions = questions.length;
  const currentQuestion = questions[currentQ];

  const handleAnswer = (optionIndex: number) => {
    setAnswers({ ...answers, [currentQuestion.id]: optionIndex });
  };

  const handleNext = () => {
    if (currentQ < totalQuestions - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) correct++;
    });
    const percentage = (correct / totalQuestions) * 100;

    let level: ExperienceLevel;
    if (percentage >= 80) level = "senior";
    else if (percentage >= 60) level = "mid";
    else if (percentage >= 40) level = "junior";
    else level = "entry";

    const matches = level === user.claimedLevel;
    setValidatedLevel(level);
    setMatchesClaim(matches);
    setShowResults(true);
  };

  const handleAcceptLevel = () => {
    updateUser({
      validatedLevel: validatedLevel!,
      stage2Complete: true,
      levelMatchesClaim: matchesClaim,
      state: "incomplete",
    });
    router.push("/dashboard");
  };

  const handleRetake = () => {
    if ((user.stage2Retakes || 0) >= 2) {
      // Max 3 retakes, enforce level
      updateUser({
        validatedLevel: validatedLevel!,
        stage2Complete: true,
        stage2Retakes: (user.stage2Retakes || 0) + 1,
        levelMatchesClaim: matchesClaim,
        state: "incomplete",
      });
      router.push("/dashboard");
      return;
    }
    updateUser({ stage2Retakes: (user.stage2Retakes || 0) + 1 });
    setCurrentQ(0);
    setAnswers({});
    setShowResults(false);
    setValidatedLevel(null);
  };

  // ── Results screen ────────────────────────────────────────────
  if (showResults) {
    return (
      <div className="min-h-screen bg-surface-50">
        <div className="mx-auto max-w-lg px-4 py-12">
          <div className="animate-slide-up card-elevated p-8 text-center">
            {matchesClaim ? (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 size={32} className="text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Level Validated!</h2>
                <p className="mt-2 text-slate-500">
                  Your claimed level of{" "}
                  <span className="font-semibold capitalize text-slate-900">{user.claimedLevel}</span>{" "}
                  has been confirmed.
                </p>
                <div className="mt-6 inline-block rounded-full bg-emerald-100 px-5 py-2 text-sm font-bold capitalize text-emerald-700">
                  Validated: {validatedLevel}
                </div>
                <button
                  onClick={handleAcceptLevel}
                  className="btn-primary mt-8 flex w-full items-center justify-center gap-2 py-3 text-sm"
                >
                  Continue to Main Assessment
                  <ArrowRight size={16} />
                </button>
              </>
            ) : (
              <>
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100">
                  <AlertTriangle size={32} className="text-amber-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Level Adjusted</h2>
                <p className="mt-2 text-slate-500">
                  Based on your evaluation, your validated level is{" "}
                  <span className="font-semibold capitalize text-amber-700">{validatedLevel}</span>{" "}
                  instead of your claimed{" "}
                  <span className="font-semibold capitalize text-slate-700">{user.claimedLevel}</span>.
                </p>
                <p className="mt-3 text-sm text-slate-400">
                  This doesn&apos;t define your potential — it helps us tailor your assessment
                  accurately.
                </p>
                <div className="mt-6 inline-block rounded-full bg-amber-100 px-5 py-2 text-sm font-bold capitalize text-amber-700">
                  Validated: {validatedLevel}
                </div>
                <div className="mt-8 space-y-3">
                  <button
                    onClick={handleAcceptLevel}
                    className="btn-primary flex w-full items-center justify-center gap-2 py-3 text-sm"
                  >
                    Accept & Continue
                    <ArrowRight size={16} />
                  </button>
                  <button
                    onClick={handleRetake}
                    className="btn-secondary flex w-full items-center justify-center gap-2 py-3 text-sm"
                  >
                    <RefreshCw size={14} />
                    Retake Evaluation
                    <span className="text-xs text-slate-400">
                      ({2 - (user.stage2Retakes || 0)} attempts left)
                    </span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Quiz screen ───────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-surface-50">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between">
            <button
              onClick={() =>
                currentQ > 0 ? setCurrentQ(currentQ - 1) : router.push("/dashboard")
              }
              className="flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-brand-600"
            >
              <ArrowLeft size={16} />
              {currentQ > 0 ? "Previous" : "Dashboard"}
            </button>
            <span className="text-sm text-slate-400">
              Question {currentQ + 1} of {totalQuestions}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-slate-200/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 transition-all duration-300"
              style={{ width: `${((currentQ + 1) / totalQuestions) * 100}%` }}
            />
          </div>
        </div>

        {/* Question */}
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

          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNext}
              disabled={answers[currentQuestion.id] === undefined}
              className="btn-primary flex items-center gap-2 px-6 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {currentQ === totalQuestions - 1 ? "Submit" : "Next"}
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
