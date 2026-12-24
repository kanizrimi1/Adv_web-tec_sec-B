interface StrengthMeterProps {
  password: string;
}

export default function StrengthMeter({
  password,
}: StrengthMeterProps) {
  let score = 0;

  if (password.length > 0) score++;

  if (
    password.length >= 8 &&
    /\d/.test(password)
  ) {
    score++;
  }

  if (/[A-Z]/.test(password)) score++;

  const strength = {
    0: {
      width: "w-0",
      color: "bg-slate-200",
      text: "",
    },
    1: {
      width: "w-1/3",
      color: "bg-red-500",
      text: "Weak",
    },
    2: {
      width: "w-2/3",
      color: "bg-yellow-400",
      text: "Medium",
    },
    3: {
      width: "w-full",
      color: "bg-green-500",
      text: "Strong",
    },
  }[score as 0 | 1 | 2 | 3];

  return (
    <div className="mt-3">
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full transition-all duration-300 ${strength.width} ${strength.color}`}
        />
      </div>

      {strength.text && (
        <p className="mt-1 text-xs font-semibold text-slate-600">
          Password strength: {strength.text}
        </p>
      )}
    </div>
  );
}