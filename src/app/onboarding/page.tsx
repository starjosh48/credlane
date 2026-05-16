"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import {
  Camera,
  Globe,
  GraduationCap,
  Linkedin,
  ArrowRight,
  ArrowLeft,
  Check,
  SkipForward,
} from "lucide-react";

const regions = [
  "West Africa",
  "East Africa",
  "Southern Africa",
  "North Africa",
  "Central Africa",
  "South Asia",
  "Southeast Asia",
  "East Asia",
  "Middle East",
  "North America",
  "South America",
  "Europe",
  "Oceania",
];

const educationLevels = [
  "High School Diploma",
  "Associate Degree",
  "Bachelor's Degree",
  "Master's Degree",
  "PhD / Doctorate",
  "Bootcamp Graduate",
  "Self-Taught",
  "Professional Certification",
];

export default function OnboardingPage() {
  const { user, updateUser } = useUser();
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [photo, setPhoto] = useState("");
  const [region, setRegion] = useState("");
  const [educationLevel, setEducationLevel] = useState("");
  const [linkedIn, setLinkedIn] = useState("");

  const totalSteps = 4;

  const canProceed = () => {
    if (step === 1) return true; // photo is "uploaded" (simulated)
    if (step === 2) return region !== "";
    if (step === 3) return educationLevel !== "";
    return true;
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    updateUser({
      photo: photo || "",
      region,
      educationLevel,
      linkedIn: linkedIn || undefined,
      onboardingComplete: true,
    });
    router.push("/dashboard");
  };

  const handleSkipLinkedIn = () => {
    handleComplete();
  };

  useEffect(() => {
    if (!user) {
      router.push("/signup");
    }
  }, [user, router]);

  if (!user) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-surface-50 px-4 py-12">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-72 w-72 rounded-full bg-brand-200/20 blur-3xl" />
        <div className="absolute -right-32 bottom-20 h-60 w-60 rounded-full bg-accent-200/15 blur-3xl" />
      </div>
      <div className="relative w-full max-w-lg">
        {/* Progress */}
        <div className="mb-8">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">
              Step {step} of {totalSteps}
            </span>
            <span className="text-sm text-slate-400">Complete your profile</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200/60">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-600 to-brand-500 transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        <div className="animate-fade-in glass-card rounded-2xl p-8">
          {/* Step 1: Photo */}
          {step === 1 && (
            <div>
              <div className="mb-6 text-center">
                <h2 className="text-xl font-bold text-slate-900">Upload your photo</h2>
                <p className="mt-1 text-sm text-slate-500">
                  This will appear on your verified profile
                </p>
              </div>
              <div className="flex flex-col items-center">
                <div
                  className="group relative mb-6 flex h-32 w-32 cursor-pointer items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-slate-300 bg-slate-50 transition hover:border-brand-400"
                  onClick={() => setPhoto("/placeholder-avatar.jpg")}
                >
                  {photo ? (
                    <div className="flex h-full w-full items-center justify-center bg-brand-100">
                      <Check size={32} className="text-brand-600" />
                    </div>
                  ) : (
                    <div className="text-center">
                      <Camera size={28} className="mx-auto text-slate-400 group-hover:text-brand-500" />
                      <span className="mt-1 block text-xs text-slate-400">Click to upload</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-slate-400">
                  {photo ? "Photo uploaded successfully" : "Click the circle to simulate upload"}
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Region */}
          {step === 2 && (
            <div>
              <div className="mb-6 text-center">
                <Globe size={28} className="mx-auto mb-2 text-brand-600" />
                <h2 className="text-xl font-bold text-slate-900">Where are you based?</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Select your region
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {regions.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRegion(r)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition ${
                      region === r
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200 hover:bg-brand-50/50"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Education */}
          {step === 3 && (
            <div>
              <div className="mb-6 text-center">
                <GraduationCap size={28} className="mx-auto mb-2 text-brand-600" />
                <h2 className="text-xl font-bold text-slate-900">Education level</h2>
                <p className="mt-1 text-sm text-slate-500">
                  What best describes your education?
                </p>
              </div>
              <div className="space-y-2">
                {educationLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setEducationLevel(level)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${
                      educationLevel === level
                        ? "border-brand-500 bg-brand-50 text-brand-700"
                        : "border-slate-200 text-slate-600 hover:border-brand-200 hover:bg-brand-50/50"
                    }`}
                  >
                    <div
                      className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                        educationLevel === level
                          ? "border-brand-600 bg-brand-600"
                          : "border-slate-300"
                      }`}
                    >
                      {educationLevel === level && <Check size={12} className="text-white" />}
                    </div>
                    {level}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: LinkedIn */}
          {step === 4 && (
            <div>
              <div className="mb-6 text-center">
                <Linkedin size={28} className="mx-auto mb-2 text-brand-600" />
                <h2 className="text-xl font-bold text-slate-900">Link your LinkedIn</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Optional — you can skip this step
                </p>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  LinkedIn profile URL
                </label>
                <input
                  type="url"
                  value={linkedIn}
                  onChange={(e) => setLinkedIn(e.target.value)}
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="mt-8 flex items-center justify-between">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1 text-sm font-medium text-slate-600 transition hover:text-brand-600"
              >
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}
            <div className="flex items-center gap-3">
              {step === 4 && (
                <button
                  onClick={handleSkipLinkedIn}
                  className="flex items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                >
                  <SkipForward size={14} />
                  Skip
                </button>
              )}
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="btn-primary flex items-center gap-2 px-6 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50"
              >
                {step === 4 ? "Complete" : "Continue"}
                {step < 4 ? <ArrowRight size={16} /> : <Check size={16} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
