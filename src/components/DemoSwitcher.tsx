"use client";

import { useUser } from "@/context/UserContext";
import { UserState } from "@/lib/types";
import { Bug } from "lucide-react";

export default function DemoSwitcher() {
  const { user, switchState } = useUser();

  if (!user) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 shadow-lg">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-amber-700">
          <Bug size={12} />
          Demo State
        </div>
        <div className="flex gap-1.5">
          {(["new", "incomplete", "emerging", "job-ready"] as UserState[]).map((state) => (
            <button
              key={state}
              onClick={() => switchState(state)}
              className={`rounded-md px-2 py-1 text-[10px] font-medium capitalize transition ${
                user.state === state
                  ? "bg-brand-600 text-white"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {state.replace("-", " ")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
