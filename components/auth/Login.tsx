"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver,
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const onValid = () => {
    window.alert("Ready to send to backend");
  };

  return (
    <main className="min-h-screen bg-teal-50 px-4 py-8 text-slate-800">
      <section className="mx-auto w-full max-w-md rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        <Link href="/" className="text-lg font-bold text-teal-800">
          WaitWise
        </Link>
        <div className="relative my-5 h-32 overflow-hidden rounded-lg">
          <Image
            src="https://queuehub.app/wp-content/uploads/2024/05/6mwFMNFW3xQeAVURz2gLQP2TeVvdKoxQDmwerJzJkVvB-18.png"
            alt="A welcoming restaurant dining room"
            fill
            sizes="(max-width: 448px) 100vw, 448px"
            className="object-cover"
          />
        </div>

        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mb-6 mt-1 text-sm text-slate-600">
          Sign in to continue with WaitWise.
        </p>

        <form
          noValidate
          onSubmit={handleSubmit(onValid)}
          className="space-y-4"
        >
          <div>
            <label
              htmlFor="login-email"
              className="mb-1 block text-sm font-medium"
            >
              Email
            </label>
            <input
              {...register("email")}
              id="login-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 aria-invalid:border-red-500"
            />
            {errors.email && (
              <p
                id="login-email-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="login-password"
              className="mb-1 block text-sm font-medium"
            >
              Password
            </label>
            <div
              className={`flex rounded-lg border focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-100 ${
                errors.password ? "border-red-500" : "border-slate-300"
              }`}
            >
              <input
                {...register("password")}
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Your password"
                required
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "login-password-error" : undefined
                }
                className="min-w-0 flex-1 rounded-l-lg px-3 py-2.5 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="px-3 text-sm font-medium text-teal-800"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.password && (
              <p
                id="login-password-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-teal-700 py-2.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            {isSubmitting ? "Signing in..." : "Login"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Don't have an account?{" "}
          <Link href="/register" className="font-semibold text-teal-800">
            Sign up
          </Link>
        </p>
      </section>
    </main>
  );
}