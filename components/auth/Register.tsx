"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { AccountType, RegisterDto } from "@/lib/dto/register.dto";

const resolver = classValidatorResolver(RegisterDto);

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
      accountType: AccountType.Customer,
    },
  });
  const accountType = useWatch({ control, name: "accountType" });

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

        <h1 className="text-2xl font-bold text-slate-900">Create account</h1>
        <p className="mb-5 mt-1 text-sm text-slate-600">
          Join WaitWise to get started.
        </p>

        <div
          className="mb-5 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1"
          role="group"
          aria-label="Account type"
        >
          {Object.values(AccountType).map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={accountType === type}
              onClick={() =>
                setValue("accountType", type, {
                  shouldDirty: true,
                  shouldValidate: true,
                })
              }
              className={`rounded-md py-2 text-sm font-medium ${
                accountType === type
                  ? "bg-white text-teal-800 shadow-sm"
                  : "text-slate-600"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onValid)}
          className="space-y-3"
        >
          <div>
            <label
              htmlFor="register-name"
              className="mb-1 block text-sm font-medium"
            >
              Full name
            </label>
            <input
              {...register("fullName")}
              id="register-name"
              autoComplete="name"
              placeholder="Your full name"
              required
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={
                errors.fullName ? "register-name-error" : undefined
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 aria-invalid:border-red-500"
            />
            {errors.fullName && (
              <p
                id="register-name-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-email"
              className="mb-1 block text-sm font-medium"
            >
              Email
            </label>
            <input
              {...register("email")}
              id="register-email"
              type="email"
              autoComplete="email"
              inputMode="email"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="you@example.com"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "register-email-error" : undefined
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 aria-invalid:border-red-500"
            />
            {errors.email && (
              <p
                id="register-email-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-phone"
              className="mb-1 block text-sm font-medium"
            >
              Phone number
            </label>
            <input
              {...register("phoneNumber")}
              id="register-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              placeholder="+977 9762338263"
              required
              aria-invalid={Boolean(errors.phoneNumber)}
              aria-describedby={
                errors.phoneNumber ? "register-phone-error" : undefined
              }
              className="w-full rounded-lg border border-slate-300 px-3 py-2 outline-none focus:border-teal-700 focus:ring-2 focus:ring-teal-100 aria-invalid:border-red-500"
            />
            {errors.phoneNumber && (
              <p
                id="register-phone-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="register-password"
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
                id="register-password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="At least 8 characters"
                required
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "register-password-error" : undefined
                }
                className="min-w-0 flex-1 rounded-l-lg px-3 py-2 outline-none"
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
                id="register-password-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.password.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirm-password"
              className="mb-1 block text-sm font-medium"
            >
              Confirm password
            </label>
            <div
              className={`flex rounded-lg border focus-within:border-teal-700 focus-within:ring-2 focus-within:ring-teal-100 ${
                errors.confirmPassword ? "border-red-500" : "border-slate-300"
              }`}
            >
              <input
                {...register("confirmPassword")}
                id="confirm-password"
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Enter your password again"
                required
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "confirm-password-error"
                    : undefined
                }
                className="min-w-0 flex-1 rounded-l-lg px-3 py-2 outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword((visible) => !visible)
                }
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="px-3 text-sm font-medium text-teal-800"
              >
                {showConfirmPassword ? "Hide" : "Show"}
              </button>
            </div>
            {errors.confirmPassword && (
              <p
                id="confirm-password-error"
                role="alert"
                className="mt-1 text-sm text-red-600"
              >
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-teal-700 py-2.5 font-semibold text-white hover:bg-teal-800 disabled:opacity-60"
          >
            {isSubmitting ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-teal-800">
            Login
          </Link>
        </p>
      </section>
    </main>
  );
}