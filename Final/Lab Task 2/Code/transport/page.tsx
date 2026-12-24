"use client";

import { useState } from "react";
import type { FormEvent } from "react";



import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

import {
  FormValues,
  FormFaults,
  validate,
} from "./validate";

const initialValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  pickupSlot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(initialValues);

  const [touched, setTouched] = useState<
    Partial<Record<keyof FormValues, boolean>>
  >({});

  const [formFaults, setFormFaults] = useState<FormFaults>({});

  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const currentErrors = validate(values);

  const isValid = Object.keys(currentErrors).length === 0;

  function handleChange(
    field: keyof FormValues,
    value: string | boolean
  ) {
    const updatedValues = {
      ...values,
      [field]: value,
    };

    setValues(updatedValues);

    setFormFaults(validate(updatedValues));
  }

  function handleBlur(field: keyof FormValues) {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));

    setFormFaults(validate(values));
  }

  function getError(field: keyof FormValues) {
    return touched[field] ? formFaults[field] : undefined;
  }

  function isFieldValid(field: keyof FormValues) {
    return touched[field] === true && !formFaults[field];
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const allTouched = Object.keys(initialValues).reduce(
      (result, key) => {
        result[key as keyof FormValues] = true;
        return result;
      },
      {} as Record<keyof FormValues, boolean>
    );

    setTouched(allTouched);

    const errors = validate(values);

    setFormFaults(errors);

    if (Object.keys(errors).length > 0) {
      return;
    }

    setSubmitted(values);
  }

  function handleReset() {
    setValues({ ...initialValues });
    setTouched({});
    setFormFaults({});
    setSubmitted(null);
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
        <PassCard data={submitted} onReset={handleReset} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100">

      {/* Header */}

      <header className="bg-blue-950 px-6 py-5 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between">

          <div>
            <h1 className="text-2xl font-extrabold tracking-wide">
              AIUB
            </h1>

            <p className="text-xs tracking-widest text-blue-200">
              TRANSPORT SERVICES
            </p>
          </div>

          <span className="rounded-full border border-blue-400 px-4 py-2 text-xs font-semibold">
            STUDENT PORTAL
          </span>

        </div>
      </header>

      {/* Main Content */}

      <section className="px-4 py-12">

        <div className="mx-auto max-w-5xl">

          {/* Page Heading */}

          <div className="mb-8 text-center">

            <span className="rounded-full bg-blue-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700">
              Monthly Bus Pass
            </span>

            <h2 className="mt-5 text-3xl font-extrabold text-slate-800 md:text-4xl">
              Transport Pass Application
            </h2>


          </div>

          {/* Form Card */}

          <div className="overflow-hidden rounded-3xl bg-white shadow-xl">

            <div className="h-2 bg-blue-700"></div>

            <div className="p-6 md:p-10">

              <div className="mb-8 border-b border-slate-100 pb-5">

                <h3 className="text-xl font-bold text-slate-800">
                  Student Information
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  Please provide your correct details.
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >

                {/* Full Name */}

                <FormField
                  label="Full Name"
                  htmlFor="fullName"
                  error={getError("fullName")}
                  valid={isFieldValid("fullName")}
                >
                  <input
                    id="fullName"
                    type="text"
                    value={values.fullName}
                    onChange={(e) =>
                      handleChange("fullName", e.target.value)
                    }
                    onBlur={() => handleBlur("fullName")}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("fullName")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("fullName")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* Student ID */}

                <FormField
                  label="Student ID"
                  htmlFor="studentId"
                  error={getError("studentId")}
                  valid={isFieldValid("studentId")}
                >
                  <input
                    id="studentId"
                    type="text"
                    value={values.studentId}
                    onChange={(e) =>
                      handleChange("studentId", e.target.value)
                    }
                    onBlur={() => handleBlur("studentId")}
                    placeholder="23-55205-3"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("studentId")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("studentId")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* AIUB Email */}

                <FormField
                  label="AIUB Email"
                  htmlFor="email"
                  error={getError("email")}
                  valid={isFieldValid("email")}
                >
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={(e) =>
                      handleChange("email", e.target.value)
                    }
                    onBlur={() => handleBlur("email")}
                    placeholder="example@student.aiub.edu"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("email")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("email")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* Mobile */}

                <FormField
                  label="Mobile"
                  htmlFor="mobile"
                  error={getError("mobile")}
                  valid={isFieldValid("mobile")}
                >
                  <input
                    id="mobile"
                    type="tel"
                    value={values.mobile}
                    onChange={(e) =>
                      handleChange("mobile", e.target.value)
                    }
                    onBlur={() => handleBlur("mobile")}
                    placeholder="01XXXXXXXXX"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("mobile")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("mobile")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* Route */}

                <FormField
                  label="Route"
                  htmlFor="route"
                  error={getError("route")}
                  valid={isFieldValid("route")}
                >
                  <select
                    id="route"
                    value={values.route}
                    onChange={(e) =>
                      handleChange("route", e.target.value)
                    }
                    onBlur={() => handleBlur("route")}
                    className={`w-full rounded-xl border bg-white px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("route")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("route")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  >
                    <option value="">Select Route</option>
                    <option value="Uttara">Uttara</option>
                    <option value="Mirpur">Mirpur</option>
                    <option value="Dhanmondi">Dhanmondi</option>
                    <option value="Banasree">Banasree</option>
                    <option value="Mohammadpur">Mohammadpur</option>
                  </select>
                </FormField>

                {/* Pickup Slot */}

                <FormField
                  label="Pickup Slot"
                  htmlFor="pickupSlot"
                  error={getError("pickupSlot")}
                  valid={isFieldValid("pickupSlot")}
                >
                  <div
                    onBlur={(e) => {
                      if (
                        !e.currentTarget.contains(
                          e.relatedTarget as Node
                        )
                      ) {
                        handleBlur("pickupSlot");
                      }
                    }}
                    className={`flex flex-wrap gap-4 rounded-xl border p-4 ${
                      getError("pickupSlot")
                        ? "border-red-500"
                        : isFieldValid("pickupSlot")
                        ? "border-green-500"
                        : "border-slate-300"
                    }`}
                  >
                    {["7:00 AM", "8:30 AM", "10:00 AM"].map(
                      (slot) => (
                        <label
                          key={slot}
                          className="flex items-center gap-2 text-sm text-slate-700"
                        >
                          <input
                            type="radio"
                            name="pickupSlot"
                            value={slot}
                            checked={values.pickupSlot === slot}
                            onChange={(e) =>
                              handleChange(
                                "pickupSlot",
                                e.target.value
                              )
                            }
                            className="accent-blue-700"
                          />

                          {slot}
                        </label>
                      )
                    )}
                  </div>
                </FormField>

                {/* Months */}

                <FormField
                  label="Months"
                  htmlFor="months"
                  error={getError("months")}
                  valid={isFieldValid("months")}
                >
                  <input
                    id="months"
                    type="number"
                    min="1"
                    max="6"
                    value={values.months}
                    onChange={(e) =>
                      handleChange("months", e.target.value)
                    }
                    onBlur={() => handleBlur("months")}
                    placeholder="1 - 6"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("months")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("months")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* Password */}

                <FormField
                  label="Password"
                  htmlFor="password"
                  error={getError("password")}
                  valid={isFieldValid("password")}
                >
                  <div className="rounded-xl border border-slate-300 p-2">
                    <input
                      id="password"
                      type="password"
                      value={values.password}
                      onChange={(e) =>
                        handleChange("password", e.target.value)
                      }
                      onBlur={() => handleBlur("password")}
                      placeholder="Enter password"
                      className="w-full rounded-lg px-2 py-2 outline-none"
                    />

                    <StrengthMeter password={values.password} />
                  </div>
                </FormField>

                {/* Confirm Password */}

                <FormField
                  label="Confirm Password"
                  htmlFor="confirmPassword"
                  error={getError("confirmPassword")}
                  valid={isFieldValid("confirmPassword")}
                >
                  <input
                    id="confirmPassword"
                    type="password"
                    value={values.confirmPassword}
                    onChange={(e) =>
                      handleChange(
                        "confirmPassword",
                        e.target.value
                      )
                    }
                    onBlur={() => handleBlur("confirmPassword")}
                    placeholder="Confirm your password"
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition focus:ring-2 ${
                      getError("confirmPassword")
                        ? "border-red-500 focus:ring-red-100"
                        : isFieldValid("confirmPassword")
                        ? "border-green-500 focus:ring-green-100"
                        : "border-slate-300 focus:border-blue-500 focus:ring-blue-100"
                    }`}
                  />
                </FormField>

                {/* Terms */}

                <div className="md:col-span-2">

                  <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-4">

                    <input
                      id="terms"
                      type="checkbox"
                      checked={values.terms}
                      onChange={(e) =>
                        handleChange("terms", e.target.checked)
                      }
                      onBlur={() => handleBlur("terms")}
                      className="h-5 w-5 accent-blue-700"
                    />

                    <label
                      htmlFor="terms"
                      className="text-sm text-slate-700"
                    >
                      I accept the transport rules and conditions.
                    </label>

                  </div>

                  {getError("terms") && (
                    <p className="mt-2 text-xs font-medium text-red-600">
                      {getError("terms")}
                    </p>
                  )}

                </div>

                {/* Error Count */}

                {Object.keys(formFaults).length > 0 && (
                  <div className="rounded-xl bg-red-50 p-4 md:col-span-2">

                    <p className="text-sm font-semibold text-red-600">
                      {Object.keys(formFaults).length} fields need attention
                    </p>

                  </div>
                )}

                {/* Apply Button */}

                <div className="md:col-span-2">

                  <button
                    type="submit"
                    disabled={!isValid}
                    className={`w-full rounded-xl px-6 py-4 font-bold text-white shadow-md transition ${
                      isValid
                        ? "cursor-pointer bg-blue-700 hover:bg-blue-800"
                        : "cursor-not-allowed bg-slate-400"
                    }`}
                  >
                    Apply for Transport Pass →
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-400">
                    Please complete all fields correctly before applying.
                  </p>

                </div>

              </form>

            </div>
          </div>


        </div>

      </section>

    </main>
  );
}