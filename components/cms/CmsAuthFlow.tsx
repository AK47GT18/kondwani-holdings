"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import {
  LuArrowLeft,
  LuArrowRight,
  LuCircleCheck,
  LuEye,
  LuEyeOff,
  LuKeyRound,
  LuLock,
  LuMail,
  LuShieldCheck,
} from "react-icons/lu";

type AuthStep = "login" | "forgot" | "verify-reset" | "two-factor";

export function CmsAuthFlow() {
  const router = useRouter();
  const [step, setStep] = useState<AuthStep>("login");
  const [email, setEmail] = useState("admin@kondaniholdings.com");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid work email address.");
      return;
    }
    if (password.trim().length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setStep("two-factor");
    setNotice("A 6-digit verification code has been sent to your device.");
  };

  const handleForgotSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setStep("verify-reset");
    setNotice(`Verification code sent to ${email}.`);
  };

  const handleResetSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (otp.trim().length < 4) {
      setError("Please enter the verification code.");
      return;
    }
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setError("Passwords do not match. Please verify and confirm.");
      return;
    }

    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
    setPassword("");
    setStep("login");
    setNotice("Password verified and updated. You can now sign in.");
  };

  const handleTwoFactorSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter a valid 6-digit 2FA code (e.g. 123456).");
      return;
    }
    router.push("/cms");
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-white lg:flex-row">
      {/* Left Image Panel with Diagonal Slash Divider on Desktop */}
      <div className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-purple-deep p-8 text-white lg:min-h-screen lg:w-[52%] lg:p-12 lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        <Image
          src="/images/hero-enterprise.jpg"
          alt="Kondani Holdings Group Headquarters"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 52vw"
          className="object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-purple-deep/90 via-purple-brand/75 to-purple-deep/95"
        />

        <div className="relative z-10 flex items-center gap-3">
          <span className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-0.5">
            <Image
              src="/images/kondani-logo.jpg"
              alt="Kondani Holdings Group"
              fill
              sizes="40px"
              className="rounded-full object-contain"
            />
          </span>
          <span className="text-base font-semibold tracking-tight">
            Kondani Holdings Group
          </span>
        </div>

        <div className="relative z-10 my-8 max-w-md lg:my-0 lg:pr-12">
          <p className="inline-flex items-center gap-2 text-xs font-medium text-[#dfd7ec]">
            <LuShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Content Management System</span>
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Manage your group content, careers &amp; operations in one place.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#dfd7ec]">
            Protected with two-factor authentication for Kondani Holdings Group
            administrators.
          </p>
        </div>

        <div className="relative z-10 text-xs text-[#dfd7ec]">
          <Link href="/" className="hover:text-white hover:underline">
            ← Return to public website
          </Link>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex flex-1 items-center justify-center bg-white px-6 py-12 sm:px-10 lg:px-14">
        <div className="w-full max-w-md">
          {notice && (
            <div
              role="status"
              className="mb-6 flex items-start gap-2.5 rounded-xl bg-purple-tint px-4 py-3 text-xs font-medium text-purple-brand"
            >
              <LuCircleCheck className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{notice}</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          {/* STEP 1: LOGIN */}
          {step === "login" && (
            <form noValidate onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Sign in to CMS
                </h2>
                <p className="mt-1.5 text-xs text-muted">
                  Enter your administrator credentials to continue.
                </p>
              </div>

              <div>
                <label
                  htmlFor="cms-email"
                  className="block text-xs font-medium text-foreground"
                >
                  Work Email
                </label>
                <div className="relative mt-1.5">
                  <LuMail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="cms-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-10 pr-4 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="cms-password"
                    className="block text-xs font-medium text-foreground"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setNotice("");
                      setStep("forgot");
                    }}
                    className="cursor-pointer text-xs font-medium text-purple-brand hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative mt-1.5">
                  <LuLock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="cms-password"
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password (min 6 chars)"
                    className="w-full rounded-xl border border-border-subtle bg-white py-2.5 pl-10 pr-10 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted hover:text-foreground"
                  >
                    {showPassword ? (
                      <LuEyeOff className="h-4 w-4" />
                    ) : (
                      <LuEye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-purple-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-hover"
              >
                <span>Continue to 2FA</span>
                <LuArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}

          {/* STEP 2: FORGOT PASSWORD */}
          {step === "forgot" && (
            <form
              noValidate
              onSubmit={handleForgotSubmit}
              className="space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep("login");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-purple-brand hover:underline"
              >
                <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Sign In</span>
              </button>

              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Forgot password
                </h2>
                <p className="mt-1.5 text-xs text-muted">
                  We&apos;ll send a verification code to reset your password.
                </p>
              </div>

              <div>
                <label
                  htmlFor="forgot-email"
                  className="block text-xs font-medium text-foreground"
                >
                  Administrator Email
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-purple-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-hover"
              >
                Send Verification Code
              </button>
            </form>
          )}

          {/* STEP 3: VERIFY CODE + CONFIRM NEW PASSWORD */}
          {step === "verify-reset" && (
            <form noValidate onSubmit={handleResetSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep("forgot");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-purple-brand hover:underline"
              >
                <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>

              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                  Verify &amp; confirm password
                </h2>
                <p className="mt-1.5 text-xs text-muted">
                  Enter the verification code and choose a new password.
                </p>
              </div>

              <div>
                <label
                  htmlFor="reset-code"
                  className="block text-xs font-medium text-foreground"
                >
                  Verification Code
                </label>
                <input
                  id="reset-code"
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="6-digit code"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="new-password"
                  className="block text-xs font-medium text-foreground"
                >
                  New Password
                </label>
                <input
                  id="new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="confirm-password"
                  className="block text-xs font-medium text-foreground"
                >
                  Confirm Password
                </label>
                <input
                  id="confirm-password"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter new password"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-2.5 text-sm text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-purple-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-hover"
              >
                Verify &amp; Save Password
              </button>
            </form>
          )}

          {/* STEP 4: 2FA VERIFICATION */}
          {step === "two-factor" && (
            <form
              noValidate
              onSubmit={handleTwoFactorSubmit}
              className="space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setOtp("");
                  setStep("login");
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-purple-brand hover:underline"
              >
                <LuArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Sign In</span>
              </button>

              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-tint text-purple-brand">
                  <LuKeyRound className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    Two-Factor Verification
                  </h2>
                  <p className="text-xs text-muted">
                    Enter any 6-digit code to open the static CMS preview.
                  </p>
                </div>
              </div>

              <div>
                <label
                  htmlFor="otp-2fa"
                  className="block text-xs font-medium text-foreground"
                >
                  6-Digit 2FA Code
                </label>
                <input
                  id="otp-2fa"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="123456"
                  className="mt-1.5 w-full rounded-xl border border-border-subtle bg-white px-4 py-3 text-center font-mono text-lg tracking-[0.35em] text-foreground focus:border-purple-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-purple-brand px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-purple-hover"
              >
                <span>Verify &amp; Enter CMS</span>
                <LuArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
