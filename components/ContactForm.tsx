"use client";

import { ChangeEvent, FormEvent, useEffect, useRef, useState } from "react";
import {
  eventTypes,
  getVehicleCapacity,
  multipleVehiclesOptions,
  vehicleOptions,
} from "@/lib/contact-form-options";
import RecaptchaCheckbox, { type RecaptchaCheckboxHandle } from "@/components/RecaptchaCheckbox";
import { containsSpam, SPAM_ERROR_MESSAGE } from "@/lib/spam-filter";
import GoogleReviewsQuoteBadge from "@/components/GoogleReviewsQuoteBadge";
import PlaceAutocompleteInput, {
  type PlaceSelectionMethod,
} from "@/components/PlaceAutocompleteInput";
const isPreviewMode = process.env.NEXT_PUBLIC_APP_MODE !== "production";

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const controlClassName =
  "mt-2 min-h-12 w-full min-w-0 rounded-lg border border-brand-text/20 bg-white px-3 text-base font-normal text-brand-text shadow-sm transition focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20";

type ValidationErrors = Record<string, string>;

function getDaysInMonth(year: number, month: number): number {
  if (month === 2) {
    return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28;
  }
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

function getNewYorkToday() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const value = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  return `${value("year")}-${value("month")}-${value("day")}`;
}

function validateForm(form: HTMLFormElement): ValidationErrors {
  const errors: ValidationErrors = {};
  const controls = Array.from(form.elements).filter(
    (element): element is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement =>
      element instanceof HTMLInputElement ||
      element instanceof HTMLSelectElement ||
      element instanceof HTMLTextAreaElement,
  );

  for (const control of controls) {
    if (!control.name || control.name === "qf_8a1d" || control.validity.valid) continue;

    if (control.validity.valueMissing) {
      if (control.name === "consent") {
        errors[control.name] = "Please agree before submitting your request.";
      } else if (control.name === "name") {
        errors.name = "Enter your first and last name.";
      } else if (control.name === "email") {
        errors.email = "Enter your email address.";
      } else if (control.name === "phone") {
        errors.phone = "Enter your phone number.";
      } else if (control.name === "pickupMonth") {
        errors.pickupMonth = "Select a pickup month.";
      } else if (control.name === "pickupDay") {
        errors.pickupDay = "Enter a pickup day.";
      } else if (control.name === "pickupYear") {
        errors.pickupYear = "Enter the four-digit pickup year.";
      } else if (control.name === "pickupTime") {
        errors.pickupTime = "Enter a pickup time.";
      } else if (control.name === "eventType") {
        errors.eventType = "Select an event type.";
      } else if (control.name === "vehicle") {
        errors.vehicle = "Select a preferred vehicle.";
      } else if (control.name === "passengers") {
        errors.passengers = "Enter the number of passengers.";
      } else if (control.name === "stops") {
        errors.stops = "Enter additional stops (0 if none).";
      } else if (control.name === "serviceHours") {
        errors.serviceHours = "Enter the estimated service hours.";
      } else if (control.name === "pickupPlace") {
        errors.pickupPlace = "Enter the pickup address or location.";
      } else if (control.name === "dropoffPlace") {
        errors.dropoffPlace = "Enter the dropoff address or destination.";
      } else if (control.name === "instructions") {
        errors.instructions = "Enter your trip details or special instructions.";
      } else {
        errors[control.name] = "This field is required.";
      }
    } else if (control.validity.typeMismatch && control.name === "email") {
      errors.email = "Enter a complete email address, such as name@example.com.";
    } else if (control.validity.patternMismatch && control.name === "phone") {
      errors.phone = "Enter a valid phone number, including your country code if needed.";
    } else if (control.validity.tooShort && control.name === "name") {
      errors.name = "Enter your first and last name.";
    } else if (control.validity.tooShort && control.name === "instructions") {
      errors.instructions = "Please provide more details about your trip (at least 5 characters).";
    } else if (control.validity.badInput && control.name === "pickupTime") {
      errors.pickupTime = "Enter a valid pickup time.";
    } else if (control.validity.rangeUnderflow || control.validity.rangeOverflow) {
      errors[control.name] = "Enter a value within the allowed range.";
    } else if (control.validity.stepMismatch) {
      errors[control.name] = "Enter a whole number.";
    } else if (control.name === "pickupYear") {
      errors.pickupYear = "Enter the four-digit pickup year.";
    } else {
      errors[control.name] = "Enter a valid value.";
    }
  }

  const monthElement = form.elements.namedItem("pickupMonth") as HTMLSelectElement | null;
  const dayElement = form.elements.namedItem("pickupDay") as HTMLInputElement | null;
  const yearElement = form.elements.namedItem("pickupYear") as HTMLInputElement | null;
  const monthValue = monthElement?.value ?? "";
  const dayValue = dayElement?.value ?? "";
  const yearValue = yearElement?.value ?? "";

  if (!monthValue) errors.pickupMonth = "Select a pickup month.";
  if (!dayValue) errors.pickupDay = "Enter a pickup day.";
  if (!yearValue) errors.pickupYear = "Enter a four-digit pickup year.";

  if (monthValue && dayValue && yearValue && /^\d{4}$/.test(yearValue)) {
    const month = Number(monthValue);
    const day = Number(dayValue);
    const year = Number(yearValue);
    const maxDay = getDaysInMonth(year, month);

    if (!Number.isInteger(day) || day < 1 || day > maxDay) {
      errors.pickupDay = `Enter a day from 1 to ${maxDay} for the selected month.`;
    } else {
      const selectedPickupDate =
        `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

      if (selectedPickupDate < getNewYorkToday()) {
        errors.pickupDay = "Please select today or a future pickup date.";
      }
    }
  }

  const timeElement = form.elements.namedItem("pickupTime") as HTMLInputElement | null;
  if (!timeElement?.value) {
    errors.pickupTime = "Enter a pickup time.";
  }

  const eventTypeElement = form.elements.namedItem("eventType") as HTMLSelectElement | null;
  if (!eventTypeElement?.value) {
    errors.eventType = "Select an event type.";
  }

  const vehicleElement = form.elements.namedItem("vehicle") as HTMLSelectElement | null;
  if (!vehicleElement?.value) {
    errors.vehicle = "Select a preferred vehicle.";
  }

  const passengersElement = form.elements.namedItem("passengers") as HTMLInputElement | null;
  if (!passengersElement?.value) {
    errors.passengers = "Enter the number of passengers.";
  }

  const stopsElement = form.elements.namedItem("stops") as HTMLInputElement | null;
  if (stopsElement?.value === "" || stopsElement?.value === undefined) {
    errors.stops = "Enter additional stops (0 if none).";
  }

  const serviceHoursElement = form.elements.namedItem("serviceHours") as HTMLInputElement | null;
  if (!serviceHoursElement?.value) {
    errors.serviceHours = "Enter the estimated service hours.";
  }

  const pickupPlaceElement = form.elements.namedItem("pickupPlace") as HTMLInputElement | null;
  if (!pickupPlaceElement?.value || pickupPlaceElement.value.trim().length < 3) {
    errors.pickupPlace = "Enter the pickup address, airport, or hotel.";
  } else if (containsSpam(pickupPlaceElement.value)) {
    errors.pickupPlace = SPAM_ERROR_MESSAGE;
  }

  const dropoffPlaceElement = form.elements.namedItem("dropoffPlace") as HTMLInputElement | null;
  if (!dropoffPlaceElement?.value || dropoffPlaceElement.value.trim().length < 3) {
    errors.dropoffPlace = "Enter the destination address, airport, or venue.";
  } else if (containsSpam(dropoffPlaceElement.value)) {
    errors.dropoffPlace = SPAM_ERROR_MESSAGE;
  }

  const instructionsElement = form.elements.namedItem("instructions");
  if (instructionsElement instanceof HTMLTextAreaElement) {
    const val = instructionsElement.value.trim();
    if (!val) {
      errors.instructions = "Enter your trip details or special instructions.";
    } else if (val.length < 5) {
      errors.instructions = "Please provide more details about your trip (at least 5 characters).";
    } else if (containsSpam(val)) {
      errors.instructions = SPAM_ERROR_MESSAGE;
    }
  }

  return errors;
}

function Field({
  label,
  name,
  required = false,
  children,
  className = "",
  error,
}: {
  label: string;
  name: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  error?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-sm font-semibold text-brand-dark" htmlFor={name}>
        {label}
        {required && <span aria-hidden="true" className="ml-1 text-brand-primary">*</span>}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm font-medium text-red-700" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [dialog, setDialog] = useState<{ type: "success" | "error" | "notice"; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [validationAttempted, setValidationAttempted] = useState(false);
  const [pickupMonth, setPickupMonth] = useState("");
  const [pickupYear, setPickupYear] = useState("");
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [passengerCount, setPassengerCount] = useState("");
  const [needsMultipleVehicles, setNeedsMultipleVehicles] = useState("");
  const [pickupPlace, setPickupPlace] = useState("");
  const [pickupPlaceId, setPickupPlaceId] = useState("");
  const [pickupSelectionMethod, setPickupSelectionMethod] =
    useState<PlaceSelectionMethod>("manual");
  const [dropoffPlace, setDropoffPlace] = useState("");
  const [dropoffPlaceId, setDropoffPlaceId] = useState("");
  const [dropoffSelectionMethod, setDropoffSelectionMethod] =
    useState<PlaceSelectionMethod>("manual");
  const [todayYear, todayMonth, todayDay] = getNewYorkToday()
    .split("-")
    .map(Number);

  const minPickupDay =
    Number(pickupYear) === todayYear && Number(pickupMonth) === todayMonth
      ? todayDay
      : 1;
  const recaptchaRef = useRef<RecaptchaCheckboxHandle>(null);
  const dialogCloseRef = useRef<HTMLButtonElement>(null);
  const maxPickupDay = pickupMonth
    ? getDaysInMonth(
      /^\d{4}$/.test(pickupYear) ? Number(pickupYear) : todayYear,
      Number(pickupMonth),
    )
    : 31;

  function handleFormChange(event: ChangeEvent<HTMLFormElement>) {
    if (event.target instanceof HTMLSelectElement && event.target.name === "pickupMonth") {
      setPickupMonth(event.target.value);
    }
    if (event.target instanceof HTMLInputElement && event.target.name === "pickupYear") {
      setPickupYear(event.target.value);
    }
    if (event.target instanceof HTMLSelectElement && event.target.name === "vehicle") {
      setSelectedVehicle(event.target.value);
    }
    if (event.target instanceof HTMLInputElement && event.target.name === "passengers") {
      setPassengerCount(event.target.value);
    }
    if (
      event.target instanceof HTMLSelectElement &&
      event.target.name === "needsMultipleVehicles"
    ) {
      setNeedsMultipleVehicles(event.target.value);
    }
    if (validationAttempted) setErrors(validateForm(event.currentTarget));
  }

  const parsedPassengers = /^\d+$/.test(passengerCount.trim())
    ? Number(passengerCount.trim())
    : null;
  const selectedVehicleCapacity = getVehicleCapacity(selectedVehicle);
  const exceedsSingleVehicle =
    selectedVehicleCapacity !== null &&
    parsedPassengers !== null &&
    parsedPassengers >= 1 &&
    parsedPassengers > selectedVehicleCapacity;
  const isWithinCapacity =
    selectedVehicleCapacity !== null &&
    parsedPassengers !== null &&
    parsedPassengers >= 1 &&
    parsedPassengers <= selectedVehicleCapacity;
  const showMultiVehicleGuidance =
    exceedsSingleVehicle ||
    needsMultipleVehicles === "Yes" ||
    needsMultipleVehicles === "Not sure — please recommend the best option";

  useEffect(() => {
    if (!dialog) return;

    dialogCloseRef.current?.focus();
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setDialog(null);
    }
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [dialog]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDialog(null);
    const form = event.currentTarget;
    const validationErrors = validateForm(form);
    setErrors(validationErrors);
    setValidationAttempted(true);
    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0];
      const field = form.elements.namedItem(firstInvalidField);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    if (isPreviewMode) {
      setDialog({ type: "notice", message: "The form is valid. Preview mode is active, so nothing was sent or saved." });
      return;
    }

    setSubmitting(true);
    const values = new FormData(form);
    const month = values.get("pickupMonth");
    const day = values.get("pickupDay");
    const year = values.get("pickupYear");
    const pickupDate = month && day && year
      ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
      : "";

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recaptchaToken,
          name: values.get("name"),
          email: values.get("email"),
          phone: values.get("phone"),
          pickupDate,
          pickupTime: values.get("pickupTime"),
          eventType: values.get("eventType"),
          vehicle: values.get("vehicle"),
          passengers: values.get("passengers"),
          needsMultipleVehicles: values.get("needsMultipleVehicles"),
          stops: values.get("stops"),
          pickupPlace: pickupPlace.trim(),
          pickupPlaceId: pickupPlaceId || null,
          pickupSelectionMethod,
          dropoffPlace: dropoffPlace.trim(),
          dropoffPlaceId: dropoffPlaceId || null,
          dropoffSelectionMethod,
          serviceHours: values.get("serviceHours"),
          instructions: values.get("instructions"),
          consent: values.get("consent") === "on",
          qf_8a1d: values.get("qf_8a1d"),
        }),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) {
        const message = result.message ?? "We couldn't submit your request. Please review the form and try again.";
        setDialog({ type: response.status === 503 ? "notice" : "error", message });
        recaptchaRef.current?.reset();
        return;
      }
      form.reset();
      setPickupMonth("");
      setPickupYear("");
      setSelectedVehicle("");
      setPassengerCount("");
      setNeedsMultipleVehicles("");
      setPickupPlace("");
      setPickupPlaceId("");
      setPickupSelectionMethod("manual");
      setDropoffPlace("");
      setDropoffPlaceId("");
      setDropoffSelectionMethod("manual");
      setErrors({});
      setValidationAttempted(false);
      recaptchaRef.current?.reset();
      setDialog({ type: "success", message: result.message ?? "Thank you. Your transportation request was received." });
    } catch {
      setDialog({ type: "error", message: "We couldn't reach the server. Please try again or call 718-397-1333." });
      recaptchaRef.current?.reset();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <section aria-labelledby="contact-form-title" className="mt-12 overflow-hidden rounded-2xl border border-brand-text/10 bg-white shadow-[0_18px_55px_rgba(41,37,33,0.08)]">
        <div className="border-b border-brand-text/10 bg-brand-soft px-5 py-6 sm:px-8">
          <p className="eyebrow mb-2">Contact and transportation inquiry</p>
          <h2 className="text-2xl font-bold text-brand-dark sm:text-3xl" id="contact-form-title">
            Tell us about your trip
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-brand-muted">
            {isPreviewMode
              ? "Explore the contact form in preview mode. Submissions are disabled."
              : "Complete the details below and the team can review your quote request."}
          </p>
          {isPreviewMode && (
            <p className="mt-4 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold leading-6 text-amber-950" role="status">
              Preview mode: this form is for display only. Sending and saving requests are disabled.
            </p>
          )}
        </div>

        <div className="px-5 pt-5 sm:px-8">
          <GoogleReviewsQuoteBadge />
        </div>
        <form aria-busy={submitting} className="space-y-8 p-5 sm:p-8" onChange={handleFormChange} onSubmit={handleSubmit} noValidate>
          {Object.keys(errors).length > 0 && (
            <p className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800" role="alert">
              Please correct the highlighted fields before continuing.
            </p>
          )}
          <fieldset className="min-w-0">
            <legend className="w-full border-b border-brand-text/10 pb-3 text-lg font-bold text-brand-accent">
              Client Information
            </legend>
            <div className="mt-5 grid min-w-0 gap-5 md:grid-cols-2">
              <Field label="First & Last Name" name="name" required error={errors.name}>
                <input id="name" name="name" required minLength={2} maxLength={100} autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} className={`${controlClassName} ${errors.name ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              <Field label="Email" name="email" required error={errors.email}>
                <input id="email" name="email" required type="email" maxLength={254} autoComplete="email" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={`${controlClassName} ${errors.email ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              <Field label="Phone Number" name="phone" required className="md:col-span-2" error={errors.phone}>
                <input
                  id="phone"
                  name="phone"
                  required
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  maxLength={40}
                  pattern="\+?[0-9\(\) .\-]{7,40}"
                  title="Enter a valid phone number, including your country code if needed."
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "phone-help phone-error" : "phone-help"}
                  className={`${controlClassName} ${errors.phone ? "border-red-600 ring-1 ring-red-600" : ""}`}
                />
                <span className="mt-1 block text-xs font-normal text-brand-muted" id="phone-help">
                  Include your country code if you are calling from outside the United States.
                </span>
              </Field>
            </div>
          </fieldset>

          <fieldset className="min-w-0">
            <legend className="w-full border-b border-brand-text/10 pb-3 text-lg font-bold text-brand-accent">
              Event Information
            </legend>
            <div className="mt-5 grid min-w-0 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="sm:col-span-2 lg:col-span-3">
                <span className="block text-sm font-semibold text-brand-dark">
                  Pick up Date
                  <span aria-hidden="true" className="ml-1 text-brand-primary">*</span>
                  <span className="sr-only"> (required)</span>
                </span>
                <div className="mt-2 grid min-w-0 grid-cols-3 gap-3">
                  <label className="sr-only" htmlFor="pickupMonth">Pick up month (required)</label>
                  <select id="pickupMonth" name="pickupMonth" required aria-invalid={Boolean(errors.pickupMonth)} aria-describedby={errors.pickupMonth ? "pickupMonth-error" : undefined} className={`${controlClassName.replace("mt-2 ", "")} ${errors.pickupMonth ? "border-red-600 ring-1 ring-red-600" : ""}`} defaultValue="">
                    <option value="">Month</option>
                    {months.map((month, index) => (
                      <option
                        key={month}
                        value={index + 1}
                        disabled={
                          Number(pickupYear) === todayYear &&
                          index + 1 < todayMonth
                        }
                      >
                        {month}
                      </option>
                    ))}
                  </select>
                  <label className="sr-only" htmlFor="pickupDay">Pick up day (required)</label>
                  <input id="pickupDay" name="pickupDay" required type="number" min={minPickupDay} max={maxPickupDay} step="1" inputMode="numeric" className={`${controlClassName.replace("mt-2 ", "")} ${errors.pickupDay ? "border-red-600 ring-1 ring-red-600" : ""}`} placeholder="Day" aria-label="Pick up day" aria-invalid={Boolean(errors.pickupDay)} aria-describedby={errors.pickupDay ? "pickupDay-error" : undefined} />
                  <label className="sr-only" htmlFor="pickupYear">Pick up year (required)</label>
                  <input
                    id="pickupYear"
                    name="pickupYear"
                    required
                    type="number"
                    min={todayYear}
                    max="9999"
                    inputMode="numeric"
                    className={`${controlClassName.replace("mt-2 ", "")} ${errors.pickupYear ? "border-red-600 ring-1 ring-red-600" : ""
                      }`}
                    placeholder="Year"
                    aria-label="Pick up year"
                    aria-invalid={Boolean(errors.pickupYear)}
                    aria-describedby={errors.pickupYear ? "pickupYear-error" : undefined}
                  />
                </div>
                {errors.pickupMonth && <p className="mt-1 text-sm font-medium text-red-700" id="pickupMonth-error">{errors.pickupMonth}</p>}
                {errors.pickupDay && <p className="mt-1 text-sm font-medium text-red-700" id="pickupDay-error">{errors.pickupDay}</p>}
                {errors.pickupYear && <p className="mt-1 text-sm font-medium text-red-700" id="pickupYear-error">{errors.pickupYear}</p>}
                <p className="mt-1 text-xs text-brand-muted">Select your scheduled pickup date (month, day, and four-digit year).</p>
              </div>

              <Field label="Pick up Time" name="pickupTime" required error={errors.pickupTime}>
                <input id="pickupTime" name="pickupTime" required type="time" aria-invalid={Boolean(errors.pickupTime)} aria-describedby={errors.pickupTime ? "pickupTime-error" : undefined} className={`${controlClassName} ${errors.pickupTime ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              <Field label="Event Type" name="eventType" required error={errors.eventType}>
                <select id="eventType" name="eventType" required defaultValue="" aria-invalid={Boolean(errors.eventType)} aria-describedby={errors.eventType ? "eventType-error" : undefined} className={`${controlClassName} ${errors.eventType ? "border-red-600 ring-1 ring-red-600" : ""}`}>
                  <option value="">Select One</option>
                  {eventTypes.map((eventType) => <option key={eventType} value={eventType}>{eventType}</option>)}
                </select>
              </Field>
              <Field label="Select Vehicle" name="vehicle" required error={errors.vehicle}>
                <select id="vehicle" name="vehicle" required defaultValue="" aria-invalid={Boolean(errors.vehicle)} aria-describedby={errors.vehicle ? "vehicle-error" : undefined} className={`${controlClassName} ${errors.vehicle ? "border-red-600 ring-1 ring-red-600" : ""}`}>
                  <option value="">Select a vehicle</option>
                  {vehicleOptions.map((vehicle) => <option key={vehicle} value={vehicle}>{vehicle}</option>)}
                </select>
              </Field>
              <Field label="Number of Passengers" name="passengers" required error={errors.passengers}>
                <input id="passengers" name="passengers" required type="number" min="1" max="999" step="1" inputMode="numeric" aria-invalid={Boolean(errors.passengers)} aria-describedby={errors.passengers ? "passengers-error" : undefined} className={`${controlClassName} ${errors.passengers ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              {(isWithinCapacity || showMultiVehicleGuidance) && (
                <div
                  aria-live="polite"
                  className={`sm:col-span-2 lg:col-span-3 rounded-xl border p-4 text-sm leading-6 ${exceedsSingleVehicle || showMultiVehicleGuidance
                      ? "border-amber-300 bg-amber-50 text-amber-950"
                      : "border-emerald-200 bg-emerald-50/70 text-emerald-950"
                    }`}
                  role="status"
                >
                  <p className="font-bold">Vehicle recommendation</p>
                  {isWithinCapacity && !showMultiVehicleGuidance ? (
                    <p className="mt-1">
                      Your selected vehicle may be a good fit for your group. Please include luggage details in the notes.
                    </p>
                  ) : (
                    <>
                      <p className="mt-1">
                        {exceedsSingleVehicle
                          ? "Your group may require multiple vehicles. Tell us about luggage, pickup locations, and itinerary details so our team can recommend the right fleet."
                          : "Tell us about luggage, pickup locations, and itinerary details so our team can recommend the right fleet combination for your group."}
                      </p>
                      <p className="mt-2 text-xs leading-5 opacity-90">
                        General fleet options for larger groups include multiple 10- or 14-passenger Mercedes-Benz Sprinter vans, paired 6-passenger Luxury SUVs, stretch limousines, mini buses, or a custom fleet combination tailored by our dispatch team.
                      </p>
                    </>
                  )}
                </div>
              )}
              <Field label="Do you need multiple vehicles?" name="needsMultipleVehicles" className="sm:col-span-2 lg:col-span-3">
                <select id="needsMultipleVehicles" name="needsMultipleVehicles" defaultValue="" className={controlClassName}>
                  <option value="">Select an option (optional)</option>
                  {multipleVehiclesOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </Field>
              <Field label="Additional Stops" name="stops" required error={errors.stops}>
                <input id="stops" name="stops" required type="number" min="0" max="999" step="1" defaultValue="0" inputMode="numeric" aria-invalid={Boolean(errors.stops)} aria-describedby={errors.stops ? "stops-error" : undefined} className={`${controlClassName} ${errors.stops ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              <Field label="Service Hours" name="serviceHours" required error={errors.serviceHours}>
                <input id="serviceHours" name="serviceHours" required type="number" min="1" max="999" step="1" inputMode="numeric" aria-invalid={Boolean(errors.serviceHours)} aria-describedby={errors.serviceHours ? "serviceHours-error" : undefined} className={`${controlClassName} ${errors.serviceHours ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
              <Field label="Pick up Place" name="pickupPlace" required className="sm:col-span-2 lg:col-span-3" error={errors.pickupPlace}>
                <PlaceAutocompleteInput
                  id="pickupPlace"
                  name="pickupPlace"
                  value={pickupPlace}
                  onValueChange={({ address, placeId, selectionMethod }) => {
                    setPickupPlace(address);
                    setPickupPlaceId(placeId);
                    setPickupSelectionMethod(selectionMethod);
                  }}
                  required
                  minLength={3}
                  maxLength={200}
                  autoComplete="street-address"
                  placeholder="e.g. JFK Terminal 4, or hotel address"
                  invalid={Boolean(errors.pickupPlace)}
                  describedBy={errors.pickupPlace ? "pickupPlace-error" : undefined}
                  className={`${controlClassName} ${errors.pickupPlace ? "border-red-600 ring-1 ring-red-600" : ""}`}
                />
              </Field>
              <Field label="Drop off Place" name="dropoffPlace" required className="sm:col-span-2 lg:col-span-3" error={errors.dropoffPlace}>
                <PlaceAutocompleteInput
                  id="dropoffPlace"
                  name="dropoffPlace"
                  value={dropoffPlace}
                  onValueChange={({ address, placeId, selectionMethod }) => {
                    setDropoffPlace(address);
                    setDropoffPlaceId(placeId);
                    setDropoffSelectionMethod(selectionMethod);
                  }}
                  required
                  minLength={3}
                  maxLength={200}
                  placeholder="e.g. Midtown Manhattan hotel or destination address"
                  invalid={Boolean(errors.dropoffPlace)}
                  describedBy={errors.dropoffPlace ? "dropoffPlace-error" : undefined}
                  className={`${controlClassName} ${errors.dropoffPlace ? "border-red-600 ring-1 ring-red-600" : ""}`}
                />
              </Field>
              <Field label="Question / Special Instructions" name="instructions" required className="sm:col-span-2 lg:col-span-3" error={errors.instructions}>
                <textarea id="instructions" name="instructions" required minLength={5} rows={5} maxLength={3000} placeholder="Please include luggage needs, multiple pickup locations, stops, event schedule, or preferred vehicle combination." aria-invalid={Boolean(errors.instructions)} aria-describedby={errors.instructions ? "instructions-error" : undefined} className={`${controlClassName} min-h-32 py-3 ${errors.instructions ? "border-red-600 ring-1 ring-red-600" : ""}`} />
              </Field>
            </div>
          </fieldset>

          <div aria-hidden="true" className="pointer-events-none absolute -left-[10000px] h-px w-px overflow-hidden">
            <label htmlFor="qf_8a1d">Leave this field empty</label>
            <input
              id="qf_8a1d"
              name="qf_8a1d"
              type="text"
              tabIndex={-1}
              autoComplete="new-password"
              autoCapitalize="off"
              spellCheck={false}
            />
          </div>

          <div className="rounded-xl border border-brand-primary/15 bg-brand-soft/70 p-4 sm:p-5">
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-brand-text">
              <input
                name="consent"
                type="checkbox"
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className={`mt-1 h-5 w-5 shrink-0 accent-brand-primary ${errors.consent ? "outline outline-2 outline-red-600" : ""}`}
              />
              <span>
                I agree that NY Travel Limo may use the information I provide to respond to my request.
                Read the <a className="text-link" href="/privacy-policy">Privacy Policy</a>.
                <span aria-hidden="true" className="ml-1 text-brand-primary">*</span>
                <span className="sr-only"> Required</span>
              </span>
            </label>
            {errors.consent && <p className="mt-2 text-sm font-medium text-red-700" id="consent-error">{errors.consent}</p>}
          </div>

          {submitting && (
            <p aria-live="polite" className="text-sm font-semibold text-brand-accent" role="status">
              Submitting your request…
            </p>
          )}

          {!isPreviewMode && <RecaptchaCheckbox ref={recaptchaRef} onTokenChange={setRecaptchaToken} />}

          <div className="flex flex-col gap-3 border-t border-brand-text/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs leading-5 text-brand-muted">
              Required fields are marked <span className="font-bold text-brand-primary">*</span>. All fields are mandatory to provide an accurate quote.
            </p>
            <button
              disabled={submitting || (!isPreviewMode && (!recaptchaToken || !process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY))}
              type="submit"
              className="inline-flex min-h-14 w-full items-center justify-center rounded-full bg-brand-secondary px-9 py-3 text-base font-bold text-brand-accent shadow-sm transition hover:bg-brand-accent hover:text-brand-secondary focus-visible:outline-offset-4 disabled:cursor-wait disabled:opacity-60 sm:w-auto"
            >
              {isPreviewMode ? "Check Form" : submitting ? "Submitting…" : "Request a Quote"}
            </button>
          </div>
        </form>
      </section>
      {dialog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/70 p-4 backdrop-blur-sm"
          onClick={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <div
            aria-describedby="contact-form-dialog-message"
            aria-labelledby="contact-form-dialog-title"
            aria-modal="true"
            className="w-full max-w-md rounded-2xl border border-brand-text/10 bg-white p-6 shadow-2xl sm:p-8"
            onKeyDown={(event) => {
              if (event.key === "Tab") {
                event.preventDefault();
                dialogCloseRef.current?.focus();
              }
            }}
            role={dialog.type === "error" ? "alertdialog" : "dialog"}
          >
            <div className={`flex h-12 w-12 items-center justify-center rounded-full text-xl font-bold ${dialog.type === "success"
              ? "bg-brand-soft text-brand-primary"
              : dialog.type === "error"
                ? "bg-red-50 text-red-700"
                : "bg-amber-50 text-amber-800"
              }`} aria-hidden="true">
              {dialog.type === "success" ? "✓" : dialog.type === "error" ? "!" : "i"}
            </div>
            <h2 className="mt-5 text-2xl font-bold text-brand-dark" id="contact-form-dialog-title">
              {dialog.type === "success" ? "Message sent" : dialog.type === "error" ? "Unable to send" : "Please note"}
            </h2>
            <p className="mt-3 text-sm leading-6 text-brand-muted" id="contact-form-dialog-message">
              {dialog.message}
            </p>
            <button
              className="mt-7 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brand-accent px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-primary focus-visible:outline-offset-4"
              onClick={() => setDialog(null)}
              ref={dialogCloseRef}
              type="button"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
