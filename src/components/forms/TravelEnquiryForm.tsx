"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { onVehicleSelected, submitEnquiry, type EnquiryResult } from "@/lib/enquiry";
import { cn } from "@/lib/utils";
import { enquirySchema, todayInIndia } from "@/lib/validations";
import type { Enquiry, EnquiryInput } from "@/types/enquiry";
import { vehicleCategories } from "@/types/vehicle";
import { EnquiryReady } from "./EnquiryReady";
import { Field, inputClass } from "./Field";

const noSubscription = () => () => {};

export function TravelEnquiryForm() {
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const today = useSyncExternalStore(noSubscription, todayInIndia, () => undefined);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      mobile: "",
      pickup: "",
      destination: "",
      travelDate: "",
      returnDate: "",
      passengers: "",
      requirements: "",
    },
  });
  const travelDate = useWatch({ control, name: "travelDate" });

  useEffect(
    () =>
      onVehicleSelected((category) => {
        setResult(null);
        setValue("vehicle", category, { shouldValidate: true });
      }),
    [setValue],
  );

  const onSubmit = async (enquiry: Enquiry) => {
    try {
      setResult(await submitEnquiry(enquiry));
    } catch {
      setError("root", { message: "Something went wrong while preparing your message. Please try again." });
    }
  };

  if (result) return <EnquiryReady result={result} onEdit={() => setResult(null)} />;

  /** Shared wiring for a field: registration, id and error association. */
  const bind = (name: keyof EnquiryInput) => ({
    ...register(name),
    id: `enquiry-${name}`,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `enquiry-${name}-error` : undefined,
  });
  const field = (name: keyof EnquiryInput) => ({ id: `enquiry-${name}`, error: errors[name]?.message });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <p className="text-sm text-muted sm:col-span-2">
        Fields marked <span className="text-accent">*</span> are required.
      </p>

      <Field {...field("name")} label="Full Name" required>
        <input {...bind("name")} required autoComplete="name" className={inputClass} />
      </Field>
      <Field {...field("mobile")} label="Mobile Number" required>
        <div className="relative">
          <span aria-hidden className="absolute inset-y-0 left-4 flex items-center text-muted">+91</span>
          <input {...bind("mobile")} required type="tel" inputMode="tel" autoComplete="tel-national" className={cn(inputClass, "pl-14")} />
        </div>
      </Field>
      <Field {...field("pickup")} label="Pickup Location" required>
        <input {...bind("pickup")} required placeholder="Area or landmark" className={inputClass} />
      </Field>
      <Field {...field("destination")} label="Destination" required>
        <input {...bind("destination")} required placeholder="City or place" className={inputClass} />
      </Field>
      <Field {...field("travelDate")} label="Travel Date" required>
        <input {...bind("travelDate")} required type="date" min={today} className={inputClass} />
      </Field>
      <Field {...field("returnDate")} label="Return Date">
        <input {...bind("returnDate")} type="date" min={travelDate || today} className={inputClass} />
      </Field>
      <Field {...field("vehicle")} label="Vehicle Category" required>
        <div className="relative">
          <select {...bind("vehicle")} required defaultValue="" className={cn(inputClass, "appearance-none pr-11")}>
            <option value="" disabled>Select a category</option>
            {vehicleCategories.map(({ id, singular }) => (
              <option key={id} value={id}>{singular}</option>
            ))}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
        </div>
      </Field>
      <Field {...field("passengers")} label="Number of Passengers" required>
        <input {...bind("passengers")} required inputMode="numeric" className={inputClass} />
      </Field>
      <Field {...field("requirements")} label="Additional Requirements" className="sm:col-span-2">
        <textarea {...bind("requirements")} rows={4} placeholder="Luggage, extra stops, timings" className={cn(inputClass, "resize-y py-3.5")} />
      </Field>

      {errors.root && <p role="alert" className="text-danger sm:col-span-2">{errors.root.message}</p>}

      <div className="flex flex-col gap-4 sm:col-span-2">
        <Button type="submit" arrow disabled={isSubmitting} className="w-full min-h-14 text-base">
          Send Enquiry
        </Button>
        <p className="text-center text-sm text-muted">Availability and pricing need to be confirmed by our team. This is not a reservation.</p>
      </div>
    </form>
  );
}
