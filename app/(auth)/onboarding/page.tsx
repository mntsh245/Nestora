"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, Check } from "lucide-react";
import { useSound } from "@/hooks/use-sound";

export default function OnboardingPage() {
  const router = useRouter();
  const { playSuccess, playPop } = useSound();

  const [skills, setSkills] = useState<string[]>(["React", "DSA"]);
  const [branch, setBranch] = useState("Computer Science & Engineering");
  const [year, setYear] = useState("3");

  const SUGGESTED_SKILLS = ["React", "Python", "C++", "DSA", "Node.js", "Java", "IoT", "Figma", "AI/ML", "SQL"];

  const toggleSkill = (skill: string) => {
    playPop();
    if (skills.includes(skill)) {
      setSkills(skills.filter((s) => s !== skill));
    } else {
      setSkills([...skills, skill]);
    }
  };

  const handleFinish = () => {
    playSuccess();
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Quick Campus Setup</span>
        </div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-foreground">
          Welcome to Campus!
        </h1>
        <p className="text-xs sm:text-sm text-foreground-secondary">
          Personalize your feed to get the most relevant notes, hackathons, and questions.
        </p>
      </div>

      <div className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">Branch</label>
          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="Computer Science & Engineering">Computer Science & Engineering</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics & Communication">Electronics & Communication</option>
            <option value="Mechanical Engineering">Mechanical Engineering</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-foreground">Select Your Top Skills</label>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_SKILLS.map((skill) => {
              const active = skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleSkill(skill)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                    active
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={handleFinish}
          className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 mt-4"
        >
          <span>Enter NESTORA Dashboard</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

