import { FormValues } from "../validate";

interface PassCardProps {
  data: FormValues;
  onReset: () => void;
}

export default function PassCard({
  data,
  onReset,
}: PassCardProps) {
  const totalFee = 1500 * Number(data.months);

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-3xl border-t-8 border-green-500 bg-white shadow-2xl">

      <div className="bg-green-50 px-8 py-10 text-center">

        

        <h1 className="text-2xl font-extrabold text-green-700">
          Application Successful!
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Your transport pass application is confirmed.
        </p>

      </div>

      <div className="space-y-5 p-8">

        <h2 className="border-b pb-3 text-lg font-bold text-slate-800">
          Transport Pass Details
        </h2>

        {[
          ["Full Name", data.fullName],
          ["Student ID", data.studentId],
          ["AIUB Email", data.email],
          ["Mobile", data.mobile],
          ["Route", data.route],
          ["Pickup Slot", data.pickupSlot],
          ["Duration", `${data.months} Months`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex justify-between gap-4 border-b border-slate-100 pb-3"
          >
            <span className="text-sm text-slate-500">
              {label}
            </span>

            <span className="text-right text-sm font-semibold text-slate-800">
              {value}
            </span>
          </div>
        ))}

        <div className="rounded-2xl bg-blue-50 p-6 text-center">

          <p className="text-sm font-medium text-slate-600">
            Total fare payable
          </p>

          <h2 className="mt-2 text-4xl font-extrabold text-blue-700">
            {totalFee.toLocaleString()} Tk
          </h2>

          <p className="mt-2 text-xs text-slate-500">
            1500 Tk × {data.months} months
          </p>

        </div>

        <button
          onClick={onReset}
          className="w-full rounded-xl bg-blue-700 px-6 py-4 font-bold text-white shadow-lg transition hover:bg-blue-800"
        >
          Apply Again
        </button>

      </div>
    </div>
  );
}