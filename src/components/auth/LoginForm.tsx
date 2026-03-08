"use client";

import { useState, type FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n";

/**
 * Login form with email and password fields.
 * Uses locale-aware labels (Bangla by default).
 */
export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const t = useTranslation("login");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    // Client-side validation
    if (!email.trim()) {
      setError(t("requiredField"));
      return;
    }
    if (!password.trim()) {
      setError(t("requiredField"));
      return;
    }

    setIsLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError(t("invalidCredentials"));
      } else if (result?.ok) {
        // Redirect to national dashboard (proxy.ts + layout will handle role-based routing)
        router.push("/national");
        router.refresh();
      }
    } catch {
      setError(t("serverError"));
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Error message */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Email field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          {t("emailLabel")}
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("emailPlaceholder")}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                     focus:border-[#006a4e] focus:outline-none focus:ring-2 focus:ring-[#006a4e]/20
                     placeholder:text-gray-400 transition-colors"
          disabled={isLoading}
          autoComplete="email"
          required
        />
      </div>

      {/* Password field */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-gray-700"
          >
            {t("passwordLabel")}
          </label>
          <a
            href="/forgot-password"
            className="text-xs text-[#006a4e] hover:underline"
          >
            {t("forgotPassword")}
          </a>
        </div>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={t("passwordPlaceholder")}
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm
                     focus:border-[#006a4e] focus:outline-none focus:ring-2 focus:ring-[#006a4e]/20
                     placeholder:text-gray-400 transition-colors"
          disabled={isLoading}
          autoComplete="current-password"
          required
        />
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full rounded-lg bg-[#006a4e] px-4 py-2.5 text-sm font-semibold text-white
                   hover:bg-[#005a40] focus:outline-none focus:ring-2 focus:ring-[#006a4e]/50
                   disabled:opacity-60 disabled:cursor-not-allowed
                   transition-colors"
      >
        {isLoading ? t("loggingIn") : t("loginButton")}
      </button>
    </form>
  );
}
