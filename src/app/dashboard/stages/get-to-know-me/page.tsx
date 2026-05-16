"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { tracks, specializationsByTrack, toolOptions } from "@/lib/dummy-data";
import { ExperienceLevel, WorkPreference } from "@/lib/types";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Briefcase,
  Wrench,
  BarChart3,
  MapPin,
} from "lucide-react";

const steps = ["Track", "Specialization", "Tools & Stack", "Experience Level", "Work Preference"];

export default function GetToKnowMePage() {
  const { user, updateUser } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [track, setTrack] = useState(user?.track || "");
  const [specialization, setSpecialization] = useState(user?.specialization || "");
  const [selectedTools, setSelectedTools] = useState<string[]>(user?.tools || []);
  const [claimedLevel, setClaimedLevel] = useState<ExperienceLevel | "">(user?.claimedLevel || "");
  const [workPreference, setWorkPreference] = useState<WorkPreference | "">(user?.workPreference || "");

  if (!user) {
    router.push("/login");
    return null;
  }

  const canProceed = () => {
    if (step === 0) return track !== "";
    if (step === 1) return specialization !== "";
    if (step === 2) return selectedTools.length > 0;
    if (step === 3) return claimedLevel !== "";
    if (step === 4) return workPreference !== "";
    return false;
  };

  const handleToolToggle = (tool: string) => {
    setSelectedTools((prev) =>
      prev.includes(tool) ? prev.filter((t) => t !== tool) : [...prev, tool]
    );
  };

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    updateUser({
      track,
      specialization,
      tools: selectedTools,
      claimedLevel: claimedLevel as ExperienceLevel,
      workPreference: workPreference as WorkPreference,
      stage1Complete: true,
      stage1Progress: 100,
      state: "incomplete",
    });
    router.push("/dashboard");
  };

  const experienceLevels: { value: ExperienceLevel; label: string; desc: string }[] = [
    { value: "entry", label: "Entry Level", desc: "Less than 1 year of experience" },
    { value: "junior", label: "Junior", desc: "1–2 years of experience" },
    { value: "mid", label: "Mid-Level", desc: "3–5 years of experience" },
    { value: "senior", label: "Senior", desc: "5+ years of experience" },
  ];

  const workPreferences: { value: WorkPreference; label: string; icon: React.ReactNode }[] = [
    { value: "remote", label: "Remote", icon: <MapPin size={16} /> },
    { value: "onsite", label: "On-site", icon: <Briefcase size={16} /> },
    { value: "hybrid", label: "Hybrid", icon: <BarChart3 size={16} /> },
  ];

  return (
    <div className="min-h-screen bg-surface-50">
      <div className="mx-auto max-w-2xl px-4 py-12">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between">
            <button
              onClick={() => (step > 0 ? setStep(step - 1) : router.push("/dashboard"))}
              className="flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-brand-600"
            >
              <ArrowLeft size={16} />
              {step > 0 ? "Back" : "Dashboard"}
            </button>
            <span className="text-sm text-slate-400">
              Step {step + 1} of {steps.length}
            </span>
          </div>
          <div className="flex gap-1.5">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                  i <= step ? "bg-gradient-to-r from-brand-600 to-brand-500" : "bg-slate-200/60"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="animate-fade-in card-elevated p-8">
          {/* Step 0: Track */}
          {step === 0 && (
            <div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">What&apos;s your track?</h2>
              <p className="mb-6 text-sm text-slate-500">
                Choose the development track that best describes your focus area.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {tracks.map((t) => (
                  <button
                    key={t}
                    onClick={() => {
                      setTrack(t);
                      setSpecialization("");
                    }}
                    className={`rounded-xl border p-4 text-left text-sm font-medium transition ${
                      track === t
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 1: Specialization */}
          {step === 1 && (
            <div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">Choose your specialization</h2>
              <p className="mb-6 text-sm text-slate-500">
                Within {track}, what do you specialize in?
              </p>
              <div className="space-y-2">
                {(specializationsByTrack[track] || []).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSpecialization(s)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition ${
                      specialization === s
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        specialization === s ? "border-brand-600 bg-brand-600" : "border-slate-300"
                      }`}
                    >
                      {specialization === s && <Check size={12} className="text-white" />}
                    </div>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Tools & Stack */}
          {step === 2 && (
            <div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">Your tools & stack</h2>
              <p className="mb-6 text-sm text-slate-500">
                Select all the technologies you work with.
                <span className="ml-1 font-medium text-brand-600">
                  ({selectedTools.length} selected)
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {toolOptions.map((tool) => (
                  <button
                    key={tool}
                    onClick={() => handleToolToggle(tool)}
                    className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                      selectedTools.includes(tool)
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200"
                    }`}
                  >
                    {selectedTools.includes(tool) && (
                      <Check size={12} className="mr-1 inline" />
                    )}
                    {tool}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Experience Level */}
          {step === 3 && (
            <div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">Your experience level</h2>
              <p className="mb-6 text-sm text-slate-500">
                How would you describe your current experience level?
              </p>
              <div className="space-y-3">
                {experienceLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setClaimedLevel(level.value)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${
                      claimedLevel === level.value
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 hover:border-brand-200"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        claimedLevel === level.value
                          ? "border-brand-600 bg-brand-600"
                          : "border-slate-300"
                      }`}
                    >
                      {claimedLevel === level.value && (
                        <Check size={12} className="text-white" />
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{level.label}</div>
                      <div className="text-xs text-slate-500">{level.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: Work Preference */}
          {step === 4 && (
            <div>
              <h2 className="mb-2 text-xl font-bold text-slate-900">Work preference</h2>
              <p className="mb-6 text-sm text-slate-500">
                How do you prefer to work?
              </p>
              <div className="grid grid-cols-3 gap-3">
                {workPreferences.map((pref) => (
                  <button
                    key={pref.value}
                    onClick={() => setWorkPreference(pref.value)}
                    className={`flex flex-col items-center gap-2 rounded-xl border p-6 transition ${
                      workPreference === pref.value
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200"
                    }`}
                  >
                    {pref.icon}
                    <span className="text-sm font-medium">{pref.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Next button */}
          <div className="mt-8 flex justify-end">
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="btn-primary flex items-center gap-2 px-6 py-2.5 text-sm disabled:cursor-not-allowed disabled:opacity-50"
            >
              {step === steps.length - 1 ? "Complete" : "Continue"}
              {step === steps.length - 1 ? <Check size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
