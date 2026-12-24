import { ReactNode } from "react";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  valid?: boolean;
  children: ReactNode;
}

export default function FormField({
  label,
  htmlFor,
  error,
  valid,
  children,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-slate-700"
      >
        {label}
      </label>

      <div
        className={`rounded-xl transition-all ${
          error
            ? "ring-2 ring-red-100"
            : valid
            ? "ring-2 ring-green-100"
            : ""
        }`}
      >
        {children}
      </div>

      {error && (
        <p className="flex items-center gap-1 text-xs font-medium text-red-600">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}