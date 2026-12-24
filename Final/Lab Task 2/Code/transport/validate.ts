export interface FormValues {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}

export type FormFaults = Partial<Record<keyof FormValues, string>>;

// route-verified
export function validate(values: FormValues): FormFaults {
  const faults: FormFaults = {};

  // Full Name
  if (
    !/^[A-Za-z ]{3,}$/.test(values.fullName.trim())
  ) {
    faults.fullName = "Enter your full name (letters only)";
  }

  // Student ID
  if (!/^\d{2}-\d{5}-\d$/.test(values.studentId)) {
    faults.studentId = "ID must look like 23-55205-3";
  }

  // AIUB Email
  if (
    !/^[^\s@]+@student\.aiub\.edu$/.test(values.email)
  ) {
    faults.email = "Use your AIUB student email";
  }

  // Mobile
  if (!/^01[3-9]\d{8}$/.test(values.mobile)) {
    faults.mobile = "Enter a valid BD mobile number";
  }

  // Route
  const validRoutes = [
    "Uttara",
    "Mirpur",
    "Dhanmondi",
    "Banasree",
    "Mohammadpur",
  ];

  if (!validRoutes.includes(values.route)) {
    faults.route = "Select a route";
  }

  // Pickup Slot
  const validSlots = [
    "7:00 AM",
    "8:30 AM",
    "10:00 AM",
  ];

  if (!validSlots.includes(values.pickupSlot)) {
    faults.pickupSlot = "Choose a pickup slot";
  }

  // Months
  const months = Number(values.months);

  if (
    !Number.isInteger(months) ||
    months < 1 ||
    months > 6 ||
    values.months.trim() === ""
  ) {
    faults.months = "Months must be 1 to 6";
  }

  // Password
  if (
    values.password.length < 8 ||
    !/[A-Z]/.test(values.password) ||
    !/[0-9]/.test(values.password)
  ) {
    faults.password = "Weak password";
  }

  // Confirm Password
  if (values.confirmPassword !== values.password) {
    faults.confirmPassword = "Passwords do not match";
  }

  // Terms
  if (!values.terms) {
    faults.terms = "You must accept the transport rules";
  }

  return faults;
}