"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { useWorkspace } from "@/context/WorkspaceContext";

const AUTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AuthFlowOverlay({
  initialStep,
}: {
  initialStep?: "signin" | "signup" | "forgot";
}) {
  const router = useRouter();
  const {
    authModal,
    setAuthModal,
    completeAuthentication,
    isEnteringWorkspace,
    user,
    pushToast,
  } = useWorkspace();

  useEffect(() => {
    if (initialStep) {
      setAuthModal(initialStep);
    }
  }, [initialStep, setAuthModal]);

  const currentStep = authModal || initialStep || "signin";

  const goToStep = (
    step: "signin" | "signup" | "forgot" | "check-email" | "otp" | "new-password" | "success"
  ) => {
    setAuthModal(step);
    if (step === "signin") router.push("/signin");
    else if (step === "signup") router.push("/signup");
    else if (step === "forgot") router.push("/forgot-password");
  };

  const [fullName, setFullName] = useState(user.name || "Tahsan");
  const [email, setEmail] = useState("anuwarhossen380@gmail.com");
  const [password, setPassword] = useState("NoterPass@2026");
  const [newPassword, setNewPassword] = useState("NewSecure@2026");
  const [confirmPassword, setConfirmPassword] = useState("NewSecure@2026");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [otpDigits, setOtpDigits] = useState(["4", "8", "2", "9", "1", "0"]);
  const [authOrigin, setAuthOrigin] = useState<"signup" | "forgot">("forgot");
  const [errorMsg, setErrorMsg] = useState("");
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, "").slice(-1);
    const next = [...otpDigits];
    next[idx] = clean;
    setOtpDigits(next);
    if (clean && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !otpDigits[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Please enter both email and password.");
      return;
    }
    setErrorMsg("");
    const inferredName =
      fullName.trim() ||
      email
        .split("@")[0]
        .replace(/[._0-9]+/g, " ")
        .trim()
        .split(" ")[0] ||
      "Tahsan";
    completeAuthentication({
      name: inferredName.charAt(0).toUpperCase() + inferredName.slice(1),
      email: email.trim(),
      remember: rememberMe,
    });
    pushToast("Welcome Back!", "Signed in to NoteNest.ai workspace.");
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      setErrorMsg("Please enter your name, email, and a 6+ character password.");
      return;
    }
    setErrorMsg("");
    setAuthOrigin("signup");
    goToStep("check-email");
  };

  return (
    <div className="flex w-full justify-center">
      <AnimatePresence mode="wait">
        {isEnteringWorkspace ? (
          <motion.div
            key="launching-workspace"
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.04 }}
            transition={{ duration: 0.32, ease: AUTH_EASE }}
            className="flex w-full max-w-[400px] flex-col items-center rounded-[24px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-8 text-center shadow-2xl"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
              className="flex size-[56px] items-center justify-center rounded-full border-2 border-[#2475ed]/20 border-t-[#2475ed]"
            >
              <img src="/assets/logo.svg" alt="NoteNest.ai" className="size-[34px]" />
            </motion.div>
            <h2 className="mt-4 text-[18px] font-semibold text-[var(--text-primary)]">
              Launching your workspace...
            </h2>
            <p className="mt-1 text-[13px] text-[var(--text-tertiary)]">
              Syncing recent meetings, Ask Fred AI & live calendar
            </p>
            <div className="mt-5 h-[5px] w-full overflow-hidden rounded-full bg-[var(--bg-secondary-hover)]">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.65, ease: AUTH_EASE }}
                className="h-full rounded-full bg-gradient-to-r from-[#2475ed] to-[#5494f4]"
              />
            </div>
          </motion.div>
        ) : (
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.24, ease: AUTH_EASE }}
          className="relative w-full max-w-[440px] overflow-hidden rounded-[24px] border border-[var(--border-secondary)] bg-[var(--bg-secondary)] p-[28px] shadow-[0_24px_64px_rgba(5,6,15,0.22)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.65)]"
        >
          {/* Subtle Top Grid & Radial Ambient Glow matching Figma 14328:51329 */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 h-[150px] opacity-40 dark:opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(128,136,154,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(128,136,154,0.14) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, black 20%, transparent 100%)",
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-12 left-1/2 h-32 w-64 -translate-x-1/2 rounded-full bg-[#2475ed]/15 blur-2xl"
          />

          {/* Back Button for secondary auth steps */}
          {currentStep !== "signin" && currentStep !== "success" && (
            <button
              type="button"
              onClick={() => {
                setErrorMsg("");
                if (currentStep === "signup" || currentStep === "forgot") {
                  goToStep("signin");
                } else if (currentStep === "check-email") {
                  goToStep(authOrigin === "signup" ? "signup" : "forgot");
                } else if (currentStep === "otp") {
                  goToStep("check-email");
                } else if (currentStep === "new-password") {
                  goToStep("otp");
                }
              }}
              className="relative z-10 mb-2 inline-flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[12px] font-medium text-[var(--text-tertiary)] hover:bg-[var(--bg-secondary-hover)] hover:text-[var(--text-primary)]"
            >
              <ArrowLeft className="size-3.5" />
              <span>Back</span>
            </button>
          )}

          {/* Brand Header */}
          <div className="relative z-10 flex flex-col items-center text-center">
            {currentStep === "success" ? (
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 360, damping: 20 }}
                className="flex size-[52px] items-center justify-center rounded-full bg-[var(--badge-success-shade)] text-[var(--badge-success)] ring-4 ring-[var(--badge-success)]/15"
              >
                <Check className="size-6" />
              </motion.div>
            ) : (
              <motion.img
                initial={{ scale: 0.85, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.35, ease: AUTH_EASE }}
                src="/assets/logo.svg"
                alt="NoteNest.ai"
                className="size-[46px]"
              />
            )}

            <h1 className="mt-4 text-[26px] font-semibold leading-[32px] tracking-[-0.02em] text-[var(--text-primary)]">
              {currentStep === "signin" && "Welcome Back!"}
              {currentStep === "signup" && "Create an Account"}
              {currentStep === "forgot" && "Forgot Password?"}
              {currentStep === "check-email" && "Check Your Email"}
              {currentStep === "otp" && "Enter OTP Code"}
              {currentStep === "new-password" && "Create a new password"}
              {currentStep === "success" &&
                (authOrigin === "signup" ? "Account Verified!" : "Password Reset Successful!")}
            </h1>

            <p className="mt-1.5 max-w-[310px] text-[13px] leading-[19px] text-[var(--text-tertiary)]">
              {currentStep === "signin" &&
                "Capture, transcribe, & share the best parts of your customer meetings."}
              {currentStep === "signup" &&
                "Set up your NoteNest.ai workspace in seconds and automate meeting notes."}
              {currentStep === "forgot" &&
                "No worries, we'll send reset instructions and a 6-digit verification code."}
              {currentStep === "check-email" &&
                `We sent a verification code to ${email}. Enter it on the next step.`}
              {currentStep === "otp" &&
                `Enter the 6-digit code sent to ${email} to verify your identity.`}
              {currentStep === "new-password" &&
                "Your new password must be different from previously used passwords."}
              {currentStep === "success" &&
                "Everything is ready. Jump straight into your live NoteNest.ai workspace."}
            </p>
          </div>

          {errorMsg && (
            <div className="relative z-10 mt-4 rounded-[10px] border border-[var(--badge-red-border)] bg-[var(--badge-red-shade)] px-3 py-2 text-[12px] text-[var(--badge-red)]">
              {errorMsg}
            </div>
          )}

          {/* STEP 1: SIGN IN */}
          {currentStep === "signin" && (
            <form onSubmit={handleSignInSubmit} className="relative z-10 mt-6 space-y-4">
              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Email
                </label>
                <div className="mt-1.5 flex h-[44px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5 focus-within:border-[#2475ed]">
                  <Mail className="size-4 shrink-0 text-[var(--text-tertiary)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Password
                </label>
                <div className="mt-1.5 flex h-[44px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5 focus-within:border-[#2475ed]">
                  <Lock className="size-4 shrink-0 text-[var(--text-tertiary)]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[13px]">
                <label className="flex cursor-pointer items-center gap-2 text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="size-4 rounded border-[var(--border-secondary)] accent-[#2475ed]"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    goToStep("forgot");
                  }}
                  className="font-medium text-[#2475ed] underline underline-offset-2 hover:opacity-85"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium transition active:scale-[0.99]"
              >
                Log In
              </button>

              <div className="flex items-center gap-3 text-[12px] text-[var(--text-tertiary)]">
                <span className="h-px flex-1 bg-[var(--border-secondary)]" />
                <span>OR</span>
                <span className="h-px flex-1 bg-[var(--border-secondary)]" />
              </div>

              {/* SSO Buttons: Google, Outlook, Zoom */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    completeAuthentication({
                      name: "Tahsan",
                      email,
                      remember: rememberMe,
                    });
                    pushToast("Google SSO Verified", "Signed in to NoteNest.ai.");
                  }}
                  className="flex h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary-hover)]"
                >
                  <span className="font-bold text-[#EA4335]">G</span>
                  <span>Google</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    completeAuthentication({
                      name: "Tahsan",
                      email,
                      remember: rememberMe,
                    });
                    pushToast("Outlook SSO Verified", "Signed in to NoteNest.ai.");
                  }}
                  className="flex h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary-hover)]"
                >
                  <span className="font-bold text-[#0078D4]">O</span>
                  <span>Outlook</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    completeAuthentication({
                      name: "Tahsan",
                      email,
                      remember: rememberMe,
                    });
                    pushToast("Zoom SSO Verified", "Signed in to NoteNest.ai.");
                  }}
                  className="flex h-[40px] items-center justify-center gap-1.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-[13px] font-medium text-[var(--text-primary)] transition hover:bg-[var(--bg-secondary-hover)]"
                >
                  <span className="font-bold text-[#2D8CFF]">Z</span>
                  <span>Zoom</span>
                </button>
              </div>

              <p className="pt-1 text-center text-[13px] text-[var(--text-tertiary)]">
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg("");
                    goToStep("signup");
                  }}
                  className="font-medium text-[#2475ed] underline underline-offset-2"
                >
                  Sign Up
                </button>
              </p>
            </form>
          )}

          {/* STEP 2: SIGN UP */}
          {currentStep === "signup" && (
            <form onSubmit={handleSignUpSubmit} className="relative z-10 mt-6 space-y-3.5">
              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Full Name
                </label>
                <div className="mt-1 flex h-[42px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <User className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Tahsan Khan"
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Work Email
                </label>
                <div className="mt-1 flex h-[42px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <Mail className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Password
                </label>
                <div className="mt-1 flex h-[42px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <Lock className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="text-[var(--text-tertiary)]"
                  >
                    {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Create Account
              </button>

              <p className="pt-1 text-center text-[13px] text-[var(--text-tertiary)]">
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => goToStep("signin")}
                  className="font-medium text-[#2475ed] underline underline-offset-2"
                >
                  Log In
                </button>
              </p>
            </form>
          )}

          {/* STEP 3: FORGOT PASSWORD */}
          {currentStep === "forgot" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setAuthOrigin("forgot");
                goToStep("check-email");
              }}
              className="relative z-10 mt-6 space-y-4"
            >
              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Email Address
                </label>
                <div className="mt-1.5 flex h-[44px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <Mail className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Reset Password
              </button>
            </form>
          )}

          {/* STEP 4: CHECK YOUR EMAIL */}
          {currentStep === "check-email" && (
            <div className="relative z-10 mt-6 space-y-3">
              <button
                type="button"
                onClick={() => goToStep("otp")}
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Enter 6-Digit Verification Code
              </button>
              <button
                type="button"
                onClick={() =>
                  pushToast("Email Resent", `Verification code resent to ${email}.`)
                }
                className="w-full text-center text-[13px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              >
                Didn&apos;t receive the email? <span className="text-[#2475ed] underline">Click to resend</span>
              </button>
            </div>
          )}

          {/* STEP 5: 6-DIGIT OTP CODE */}
          {currentStep === "otp" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (otpDigits.some((d) => !d)) {
                  setErrorMsg("Please fill all 6 digits.");
                  return;
                }
                setErrorMsg("");
                if (authOrigin === "signup") {
                  goToStep("success");
                } else {
                  goToStep("new-password");
                }
              }}
              className="relative z-10 mt-6 space-y-5"
            >
              <div className="grid grid-cols-6 gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      otpRefs.current[idx] = el;
                    }}
                    inputMode="numeric"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="h-[48px] rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] text-center text-[18px] font-semibold text-[var(--text-primary)] focus:border-[#2475ed] focus:outline-none"
                  />
                ))}
              </div>
              <button
                type="submit"
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Verify Code
              </button>
            </form>
          )}

          {/* STEP 6: CREATE NEW PASSWORD */}
          {currentStep === "new-password" && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newPassword !== confirmPassword) {
                  setErrorMsg("Passwords do not match.");
                  return;
                }
                setErrorMsg("");
                goToStep("success");
              }}
              className="relative z-10 mt-6 space-y-3.5"
            >
              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  New Password
                </label>
                <div className="mt-1 flex h-[42px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <Lock className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[13px] font-medium text-[var(--text-secondary)]">
                  Confirm Password
                </label>
                <div className="mt-1 flex h-[42px] items-center gap-2.5 rounded-[10px] border border-[var(--border-secondary)] bg-[var(--bg-primary)] px-3.5">
                  <Lock className="size-4 text-[var(--text-tertiary)]" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-transparent text-[14px] text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Reset Password
              </button>
            </form>
          )}

          {/* STEP 7: SUCCESSFUL -> ENTER PRODUCT */}
          {currentStep === "success" && (
            <div className="relative z-10 mt-6">
              <button
                type="button"
                onClick={() => {
                  completeAuthentication({
                    name: fullName.trim() || "Tahsan",
                    email,
                    remember: rememberMe,
                  });
                  pushToast("Workspace Ready", "Welcome to NoteNest.ai!");
                }}
                className="btn-primary-gradient flex h-[44px] w-full items-center justify-center rounded-[10px] text-[14px] font-medium"
              >
                Continue to Dashboard
              </button>
            </div>
          )}
        </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
