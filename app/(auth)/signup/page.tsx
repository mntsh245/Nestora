// "use client";

// import React, { useState } from "react";
// import Link from "next/link";
// import { useRouter } from "next/navigation";
// import {
//   ArrowRight,
//   ArrowLeft,
//   Lock,
//   Mail,
//   User,
//   School,
//   Sparkles,
//   Check,
//   AlertCircle,
//   Eye,
//   EyeOff,
//   ShieldCheck,
// } from "lucide-react";
// import { ALLOWED_COLLEGES, isAllowedCollegeEmail } from "@/lib/constants/colleges";
// import { PasswordMeter } from "@/components/auth/password-meter";
// import { useSound } from "@/hooks/use-sound";

// export default function SignupPage() {
//   const router = useRouter();
//   const { playSuccess, playError, playPop } = useSound();

//   const [step, setStep] = useState<1 | 2 | 3>(1);

//   // Step 1: Account
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);

//   // Step 2: Academic Details
//   const [collegeId, setCollegeId] = useState("col-bbditm");
//   const [branch, setBranch] = useState("Computer Science & Engineering");
//   const [yearOfStudy, setYearOfStudy] = useState("3");
//   const [rollNumber, setRollNumber] = useState("");
//   const [phone, setPhone] = useState("");

//   // Step 3: About You & Consent
//   const [skills, setSkills] = useState<string[]>(["React", "Python", "DSA"]);
//   const [newSkill, setNewSkill] = useState("");
//   const [interests, setInterests] = useState<string[]>(["Hackathons", "Placements"]);
//   const [bio, setBio] = useState("");
//   const [termsConsent, setTermsConsent] = useState(false);
//   const [dpdpConsent, setDpdpConsent] = useState(false);

//   const [errorMsg, setErrorMsg] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   // Suggested skills
//   const POPULAR_SKILLS = ["React", "Python", "C++", "DSA", "Node.js", "Java", "IoT", "Figma", "AI/ML"];
//   const POPULAR_INTERESTS = ["Hackathons", "Competitive Programming", "Web Dev", "Robotics", "Placements", "Open Source"];

//   const handleStep1Next = (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMsg("");

//     if (!fullName.trim()) {
//       playError();
//       setErrorMsg("Please enter your full name.");
//       return;
//     }

//     const { isAllowed } = isAllowedCollegeEmail(email);
//     if (!isAllowed) {
//       playError();
//       setErrorMsg(
//         "Institutional domain required. Use your college email (e.g. @bbditm.ac.in or @demo.nestora.dev)."
//       );
//       return;
//     }

//     if (password.length < 8) {
//       playError();
//       setErrorMsg("Password must be at least 8 characters long.");
//       return;
//     }

//     if (password !== confirmPassword) {
//       playError();
//       setErrorMsg("Passwords do not match.");
//       return;
//     }

//     playPop();
//     setStep(2);
//   };

//   const handleStep2Next = (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMsg("");

//     if (!branch) {
//       playError();
//       setErrorMsg("Please select your academic branch.");
//       return;
//     }

//     playPop();
//     setStep(3);
//   };

//   const handleAddSkill = (skill: string) => {
//     if (!skill.trim() || skills.includes(skill.trim())) return;
//     setSkills([...skills, skill.trim()]);
//     setNewSkill("");
//     playPop();
//   };

//   const handleRemoveSkill = (skillToRemove: string) => {
//     setSkills(skills.filter((s) => s !== skillToRemove));
//     playPop();
//   };

//   const handleToggleInterest = (item: string) => {
//     if (interests.includes(item)) {
//       setInterests(interests.filter((i) => i !== item));
//     } else {
//       setInterests([...interests, item]);0
//     }
//     playPop();
//   };

//   const handleFinalSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setErrorMsg("");

//     if (!termsConsent || !dpdpConsent) {
//       playError();
//       setErrorMsg("Mandatory consent required under DPDP Act 2023 to proceed.");
//       return;
//     }

//     setIsLoading(true);

//     setTimeout(() => {
//       setIsLoading(false);
//       playSuccess();
//       router.push(`/verify-email?email=${encodeURIComponent(email)}`);
//     }, 800);
//   };

//   return (
//     <div className="w-full max-w-md mx-auto">
//       {/* Step Progress Bar */}
//       <div className="mb-6">
//         <div className="flex items-center justify-between mb-2">
//           <span className="text-xs font-bold text-primary uppercase tracking-wider">
//             Step {step} of 3
//           </span>
//           <span className="text-xs text-foreground-secondary">
//             {step === 1 && "Account Credentials"}
//             {step === 2 && "Academic Details"}
//             {step === 3 && "Profile & DPDP Consent"}
//           </span>
//         </div>
//         <div className="flex items-center gap-2">
//           {[1, 2, 3].map((s) => (
//             <div
//               key={s}
//               className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
//                 s <= step ? "bg-primary" : "bg-surface-subtle"
//               }`}
//             />
//           ))}
//         </div>
//       </div>

//       {errorMsg && (
//         <div className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-start gap-2 animate-in fade-in">
//           <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
//           <span>{errorMsg}</span>
//         </div>
//       )}

//       {/* STEP 1: Account */}
//       {step === 1 && (
//         <form onSubmit={handleStep1Next} className="space-y-4">
//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Full Name</label>
//             <div className="relative">
//               <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//               <input
//                 type="text"
//                 value={fullName}
//                 onChange={(e) => setFullName(e.target.value)}
//                 placeholder="e.g. Aarav Sharma"
//                 required
//                 className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
//               />
//             </div>
//           </div>

//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground flex items-center justify-between">
//               <span>College Email</span>
//               <span className="text-[10px] text-foreground-secondary font-mono">@bbditm.ac.in</span>
//             </label>
//             <div className="relative">
//               <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="student@bbditm.ac.in"
//                 required
//                 className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
//               />
//             </div>
//             <p className="text-[10px] text-foreground-secondary">
//               Demo tip: You can also use <span className="font-mono text-primary font-bold">student@demo.nestora.dev</span>
//             </p>
//           </div>

//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Create Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="Minimum 8 characters"
//                 required
//                 className="w-full h-11 pl-10 pr-10 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-foreground-secondary hover:text-foreground"
//               >
//                 {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
//               </button>
//             </div>
//             <PasswordMeter pass={password} />
//           </div>

//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Confirm Password</label>
//             <div className="relative">
//               <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
//               <input
//                 type={showPassword ? "text" : "password"}
//                 value={confirmPassword}
//                 onChange={(e) => setConfirmPassword(e.target.value)}
//                 placeholder="Re-enter password"
//                 required
//                 className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
//               />
//             </div>
//           </div>

//           <button
//             type="submit"
//             className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 mt-4"
//           >
//             <span>Continue to Academic Details</span>
//             <ArrowRight className="w-4 h-4" />
//           </button>
//         </form>
//       )}

//       {/* STEP 2: Academic Details */}
//       {step === 2 && (
//         <form onSubmit={handleStep2Next} className="space-y-4 animate-in fade-in">
//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">College / University</label>
//             <select
//               value={collegeId}
//               onChange={(e) => setCollegeId(e.target.value)}
//               className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//             >
//               {ALLOWED_COLLEGES.map((col) => (
//                 <option key={col.id} value={col.id}>
//                   {col.name} ({col.domain})
//                 </option>
//               ))}
//             </select>
//           </div>

//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Branch / Department</label>
//             <select
//               value={branch}
//               onChange={(e) => setBranch(e.target.value)}
//               className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//             >
//               <option value="Computer Science & Engineering">Computer Science & Engineering (CSE)</option>
//               <option value="Information Technology">Information Technology (IT)</option>
//               <option value="Electronics & Communication">Electronics & Communication (ECE)</option>
//               <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
//               <option value="Civil Engineering">Civil Engineering (CE)</option>
//             </select>
//           </div>

//           <div className="grid grid-cols-2 gap-3">
//             <div className="space-y-1.5">
//               <label className="text-xs font-semibold text-foreground">Year of Study</label>
//               <select
//                 value={yearOfStudy}
//                 onChange={(e) => setYearOfStudy(e.target.value)}
//                 className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//               >
//                 <option value="1">1st Year</option>
//                 <option value="2">2nd Year</option>
//                 <option value="3">3rd Year</option>
//                 <option value="4">4th Year</option>
//               </select>
//             </div>

//             <div className="space-y-1.5">
//               <label className="text-xs font-semibold text-foreground">
//                 Roll Number <span className="text-[10px] text-foreground-secondary">(Optional)</span>
//               </label>
//               <input
//                 type="text"
//                 value={rollNumber}
//                 onChange={(e) => setRollNumber(e.target.value)}
//                 placeholder="e.g. 220054010..."
//                 className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//               />
//             </div>
//           </div>

//           <div className="flex items-center gap-3 pt-4">
//             <button
//               type="button"
//               onClick={() => {
//                 playPop();
//                 setStep(1);
//               }}
//               className="h-11 px-4 rounded-xl border border-surface-border hover:bg-surface-subtle text-foreground text-sm font-semibold flex items-center gap-1.5"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               <span>Back</span>
//             </button>

//             <button
//               type="submit"
//               className="flex-1 h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
//             >
//               <span>Next: Skills & Consent</span>
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           </div>
//         </form>
//       )}

//       {/* STEP 3: Skills, Interests & DPDP Consent */}
//       {step === 3 && (
//         <form onSubmit={handleFinalSubmit} className="space-y-4 animate-in fade-in">
//           {/* Skills Input */}
//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Your Skills & Tech Stack</label>
//             <div className="flex items-center gap-2">
//               <input
//                 type="text"
//                 value={newSkill}
//                 onChange={(e) => setNewSkill(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") {
//                     e.preventDefault();
//                     handleAddSkill(newSkill);
//                   }
//                 }}
//                 placeholder="Type a skill and hit Enter..."
//                 className="flex-1 h-9 px-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//               />
//               <button
//                 type="button"
//                 onClick={() => handleAddSkill(newSkill)}
//                 className="h-9 px-3 text-xs font-semibold rounded-xl bg-surface-subtle hover:bg-primary/10 hover:text-primary border border-surface-border"
//               >
//                 Add
//               </button>
//             </div>
//             {/* Selected Skills Chips */}
//             <div className="flex flex-wrap gap-1.5 pt-1">
//               {skills.map((s) => (
//                 <span
//                   key={s}
//                   onClick={() => handleRemoveSkill(s)}
//                   className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20"
//                   title="Click to remove"
//                 >
//                   {s} &times;
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Interests Chips */}
//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">Academic & Campus Interests</label>
//             <div className="flex flex-wrap gap-1.5">
//               {POPULAR_INTERESTS.map((item) => {
//                 const isSelected = interests.includes(item);
//                 return (
//                   <button
//                     key={item}
//                     type="button"
//                     onClick={() => handleToggleInterest(item)}
//                     className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${
//                       isSelected
//                         ? "bg-violet-accent text-white border-violet-accent shadow-sm"
//                         : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
//                     }`}
//                   >
//                     {item}
//                   </button>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Bio */}
//           <div className="space-y-1.5">
//             <label className="text-xs font-semibold text-foreground">
//               Short Student Bio <span className="text-[10px] text-foreground-secondary">(Optional)</span>
//             </label>
//             <textarea
//               rows={2}
//               value={bio}
//               onChange={(e) => setBio(e.target.value)}
//               placeholder="e.g. 3rd year CSE student interested in Full Stack & competitive programming."
//               className="w-full p-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
//             />
//           </div>

//           {/* DPDP Act 2023 Consent Checkboxes */}
//           <div className="p-3.5 rounded-2xl bg-surface-subtle/70 border border-surface-border space-y-2.5 text-xs text-foreground-secondary">
//             <div className="flex items-start gap-2">
//               <input
//                 type="checkbox"
//                 id="dpdpConsent"
//                 checked={dpdpConsent}
//                 onChange={(e) => setDpdpConsent(e.target.checked)}
//                 className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer shrink-0"
//               />
//               <label htmlFor="dpdpConsent" className="leading-snug cursor-pointer select-none">
//                 <span className="font-bold text-foreground">DPDP Act 2023 Consent:</span> I consent to NESTORA processing my academic affiliation and college email strictly for verification and student collaboration.
//               </label>
//             </div>

//             <div className="flex items-start gap-2">
//               <input
//                 type="checkbox"
//                 id="termsConsent"
//                 checked={termsConsent}
//                 onChange={(e) => setTermsConsent(e.target.checked)}
//                 className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer shrink-0"
//               />
//               <label htmlFor="termsConsent" className="leading-snug cursor-pointer select-none">
//                 I agree to the{" "}
//                 <Link href="/terms" target="_blank" className="text-primary font-semibold underline">
//                   Terms of Service
//                 </Link>{" "}
//                 and Academic Integrity Code (no assignment cheating).
//               </label>
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex items-center gap-3 pt-3">
//             <button
//               type="button"
//               onClick={() => {
//                 playPop();
//                 setStep(2);
//               }}
//               className="h-11 px-4 rounded-xl border border-surface-border hover:bg-surface-subtle text-foreground text-sm font-semibold flex items-center gap-1.5"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               <span>Back</span>
//             </button>

//             <button
//               type="submit"
//               disabled={isLoading}
//               className="flex-1 h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
//             >
//               {isLoading ? (
//                 <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
//               ) : (
//                 <>
//                   <ShieldCheck className="w-4 h-4" />
//                   <span>Create Student Account</span>
//                 </>
//               )}
//             </button>
//           </div>
//         </form>
//       )}

//       {/* Switch to Login */}
//       <div className="mt-6 pt-6 border-t border-surface-border text-center text-xs text-foreground-secondary">
//         Already verified on NESTORA?{" "}
//         <Link href="/login" className="font-bold text-primary hover:underline">
//           Sign In
//         </Link>
//       </div>
//     </div>
//   );
// }

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  User,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { ALLOWED_COLLEGES, isAllowedCollegeEmail } from "@/lib/constants/colleges";
import { useSound } from "@/hooks/use-sound";

export default function SignupPage() {
  const router = useRouter();
  const { playSuccess, playError, playPop } = useSound();

  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Account
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  // Step 2: Academic Details
  const [collegeId, setCollegeId] = useState("col-bbditm");
  const [branch, setBranch] = useState("Computer Science & Engineering");
  const [yearOfStudy, setYearOfStudy] = useState("3");
  const [rollNumber, setRollNumber] = useState("");

  // Step 3: About You & Consent
  const [skills, setSkills] = useState<string[]>(["React", "Python", "DSA"]);
  const [newSkill, setNewSkill] = useState("");
  const [interests, setInterests] = useState<string[]>(["Hackathons", "Placements"]);
  const [bio, setBio] = useState("");
  const [termsConsent, setTermsConsent] = useState(false);
  const [dpdpConsent, setDpdpConsent] = useState(false);

  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const POPULAR_INTERESTS = [
    "Hackathons",
    "Competitive Programming",
    "Web Dev",
    "Robotics",
    "Placements",
    "Open Source",
  ];

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!fullName.trim()) {
      playError();
      setErrorMsg("Please enter your full name.");
      return;
    }

    const { isAllowed } = isAllowedCollegeEmail(email);
    // if (!isAllowed) {
    //   playError();
    //   setErrorMsg(
    //     "Institutional domain required. Use your college email (e.g. @bbditm.ac.in, @bbdnitm.ac.in, or @demo.nestora.dev)."
    //   );
    //   return;
    // }
    if (!email.trim() || !email.includes("@")) {
      playError();
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    playPop();
    setStep(2);
  };

  const handleStep2Next = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!branch) {
      playError();
      setErrorMsg("Please select your academic branch.");
      return;
    }

    playPop();
    setStep(3);
  };

  const handleAddSkill = (skill: string) => {
    if (!skill.trim() || skills.includes(skill.trim())) return;
    setSkills([...skills, skill.trim()]);
    setNewSkill("");
    playPop();
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
    playPop();
  };

  const handleToggleInterest = (item: string) => {
    if (interests.includes(item)) {
      setInterests(interests.filter((i) => i !== item));
    } else {
      setInterests([...interests, item]);
    }
    playPop();
  };

  const handleFinalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!termsConsent || !dpdpConsent) {
      playError();
      setErrorMsg("Mandatory consent required under DPDP Act 2023 to proceed.");
      return;
    }

    setIsLoading(true);

    try {
      const res = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim().toLowerCase(),
          mode: "signup",
          profile: {
            full_name: fullName,
            college_id: collegeId,
            branch,
            year_of_study: yearOfStudy,
            roll_number: rollNumber,
            skills,
            interests,
            bio,
            dpdp_consent_at: new Date().toISOString(),
          },
        }),
      });
      const data = await res.json();
      setIsLoading(false);

      if (!res.ok) {
        playError();
        setErrorMsg(data.error || "Failed to send OTP.");
        return;
      }

      //     playSuccess();
      //     router.push(`/verify-email?email=${encodeURIComponent(email)}&mode=signup`);
      //   } catch {
      //     setIsLoading(false);
      //     playError();
      //     setErrorMsg("Network error while sending verification code.");
      //   }
      // };
      playSuccess();
      const query = new URLSearchParams({
        email: email.trim().toLowerCase(),
        mode: "signup",
        ...(data.devCode ? { devCode: data.devCode } : {}),
      });
      router.push(`/verify-email?${query.toString()}`);
    } catch {
      setIsLoading(false);
      playError();
      setErrorMsg("Network error while sending verification code.");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Step Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-primary uppercase tracking-wider">
            Step {step} of 3
          </span>
          <span className="text-xs text-foreground-secondary">
            {step === 1 && "Account Details"}
            {step === 2 && "Academic Details"}
            {step === 3 && "Profile & DPDP Consent"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${s <= step ? "bg-primary" : "bg-surface-subtle"
                }`}
            />
          ))}
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 mb-4 rounded-xl bg-red-500/10 border border-red-500/20 text-xs font-semibold text-red-600 dark:text-red-400 flex items-start gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* STEP 1: Account */}
      {step === 1 && (
        <form onSubmit={handleStep1Next} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Full Name</label>
            <div className="relative">
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Mantasha"
                required
                className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground flex items-center justify-between">
              <span>College Email</span>
              <span className="text-[10px] text-foreground-secondary font-mono">@bbdnitm.ac.in</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground-secondary pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@bbdnitm.ac.in"
                required
                className="w-full h-11 pl-10 pr-4 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-150"
              />
            </div>
            <p className="text-[10px] text-foreground-secondary">
              Demo tip: You can also use{" "}
              <span className="font-mono text-primary font-bold">student@demo.nestora.dev</span>
            </p>
          </div>

          <button
            type="submit"
            className="w-full h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 mt-4"
          >
            <span>Continue to Academic Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      )}

      {/* STEP 2: Academic Details */}
      {step === 2 && (
        <form onSubmit={handleStep2Next} className="space-y-4 animate-in fade-in">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">College / University</label>
            <select
              value={collegeId}
              onChange={(e) => setCollegeId(e.target.value)}
              className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              {ALLOWED_COLLEGES.map((col) => (
                <option key={col.id} value={col.id}>
                  {col.name} ({col.domain})
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Branch / Department</label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="Computer Science & Engineering">
                Computer Science & Engineering (CSE)
              </option>
              <option value="Information Technology">Information Technology (IT)</option>
              <option value="Electronics & Communication">
                Electronics & Communication (ECE)
              </option>
              <option value="Mechanical Engineering">Mechanical Engineering (ME)</option>
              <option value="Civil Engineering">Civil Engineering (CE)</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Year of Study</label>
              <select
                value={yearOfStudy}
                onChange={(e) => setYearOfStudy(e.target.value)}
                className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">
                Roll Number <span className="text-[10px] text-foreground-secondary">(Optional)</span>
              </label>
              <input
                type="text"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                placeholder="e.g. 230054010..."
                className="w-full h-11 px-3 text-sm rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-3 pt-4">
            <button
              type="button"
              onClick={() => {
                playPop();
                setStep(1);
              }}
              className="h-11 px-4 rounded-xl border border-surface-border hover:bg-surface-subtle text-foreground text-sm font-semibold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              className="flex-1 h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <span>Next: Skills & Consent</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: Skills, Interests & DPDP Consent */}
      {step === 3 && (
        <form onSubmit={handleFinalSubmit} className="space-y-4 animate-in fade-in">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Your Skills & Tech Stack</label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={newSkill}
                onChange={(e) => setNewSkill(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSkill(newSkill);
                  }
                }}
                placeholder="Type a skill and hit Enter..."
                className="flex-1 h-9 px-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              <button
                type="button"
                onClick={() => handleAddSkill(newSkill)}
                className="h-9 px-3 text-xs font-semibold rounded-xl bg-surface-subtle hover:bg-primary/10 hover:text-primary border border-surface-border"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {skills.map((s) => (
                <span
                  key={s}
                  onClick={() => handleRemoveSkill(s)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-red-500/10 hover:text-red-500 hover:border-red-500/20"
                  title="Click to remove"
                >
                  {s} &times;
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">Academic & Campus Interests</label>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_INTERESTS.map((item) => {
                const isSelected = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleToggleInterest(item)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors ${isSelected
                      ? "bg-violet-accent text-white border-violet-accent shadow-sm"
                      : "bg-surface text-foreground-secondary border-surface-border hover:bg-surface-subtle"
                      }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-foreground">
              Short Student Bio{" "}
              <span className="text-[10px] text-foreground-secondary">(Optional)</span>
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="e.g. B.Tech CSE student interested in Full Stack, Cloud & competitive programming."
              className="w-full p-3 text-xs rounded-xl bg-surface border border-surface-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-surface-subtle/70 border border-surface-border space-y-2.5 text-xs text-foreground-secondary">
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="dpdpConsent"
                checked={dpdpConsent}
                onChange={(e) => setDpdpConsent(e.target.checked)}
                className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer shrink-0"
              />
              <label htmlFor="dpdpConsent" className="leading-snug cursor-pointer select-none">
                <span className="font-bold text-foreground">DPDP Act 2023 Consent:</span> I consent
                to NESTORA processing my academic affiliation and college email strictly for
                verification and student collaboration.
              </label>
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="termsConsent"
                checked={termsConsent}
                onChange={(e) => setTermsConsent(e.target.checked)}
                className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 border-surface-border cursor-pointer shrink-0"
              />
              <label htmlFor="termsConsent" className="leading-snug cursor-pointer select-none">
                I agree to the{" "}
                <Link href="/terms" target="_blank" className="text-primary font-semibold underline">
                  Terms of Service
                </Link>{" "}
                and Academic Integrity Code (no assignment cheating).
              </label>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-3">
            <button
              type="button"
              onClick={() => {
                playPop();
                setStep(2);
              }}
              className="h-11 px-4 rounded-xl border border-surface-border hover:bg-surface-subtle text-foreground text-sm font-semibold flex items-center gap-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 h-11 rounded-xl text-sm font-bold text-white bg-primary hover:bg-primary-hover shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Send Verification OTP</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* Switch to Login */}
      <div className="mt-6 pt-6 border-t border-surface-border text-center text-xs text-foreground-secondary">
        Already verified on NESTORA?{" "}
        <Link href="/login" className="font-bold text-primary hover:underline">
          Sign In
        </Link>
      </div>
    </div>
  );
}