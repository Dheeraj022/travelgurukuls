"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useForm, type FieldPath } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Search,
  MapPin,
  Sparkles,
  Calendar,
  Users,
  Wallet,
  UserCheck,
  Loader2,
  AlertCircle,
  MessageCircle,
  Phone,
  Info,
  Heart,
  Home,
  Compass,
  Crown,
  Mountain,
  Briefcase,
  Globe2,
} from "lucide-react";
import {
  enquirySchema,
  type EnquiryFormValues,
  holidayTypeOptions,
  budgetOptions,
  travelMonths,
  stepFields,
} from "@/lib/validations/enquiry";
import {
  ENQUIRY_FORM_ENDPOINT,
  isEnquiryFormConfigured,
  getAttributionData,
} from "@/lib/form-config";
import { allDestinations } from "@/data/destinations";
import { siteConfig, buildWhatsAppUrl } from "@/data/site-config";
import { trackEvent } from "@/lib/analytics";
import type { AttributionData } from "@/types";

interface MultiStepEnquiryFormProps {
  defaultDestination?: string;
  defaultHolidayType?: string;
  defaultMonth?: string;
  defaultAdults?: number;
  sourceLabel?: string;
  compact?: boolean;
}

const STEP_META = [
  { id: 1, title: "Destination", icon: MapPin },
  { id: 2, title: "Style", icon: Sparkles },
  { id: 3, title: "Dates", icon: Calendar },
  { id: 4, title: "Travellers", icon: Users },
  { id: 5, title: "Budget", icon: Wallet },
  { id: 6, title: "Contact", icon: UserCheck },
] as const;

const POPULAR_SLUGS = [
  "maldives",
  "bali",
  "dubai",
  "thailand",
  "singapore",
  "switzerland",
  "japan",
  "france",
  "greece",
  "turkey",
];

const HOLIDAY_ICON_MAP: Record<string, typeof Heart> = {
  honeymoon: Heart,
  family: Home,
  friends: Users,
  luxury: Crown,
  adventure: Mountain,
  corporate: Briefcase,
  other: Globe2,
};

const HOLIDAY_HINT_MAP: Record<string, string> = {
  honeymoon: "Private stays & unhurried days for two",
  family: "Comfortable pace for kids & parents",
  friends: "Fun stays, activities & shared experiences",
  luxury: "Five-star resorts & private transfers",
  adventure: "Safaris, mountains, islands & active routes",
  corporate: "Team offsites & group coordination",
  other: "Tell us what you have in mind",
};

export function MultiStepEnquiryForm({
  defaultDestination = "",
  defaultHolidayType = "",
  defaultMonth = "",
  defaultAdults = 2,
  sourceLabel = "website_enquiry_form",
  compact = false,
}: MultiStepEnquiryFormProps) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [destinationSearch, setDestinationSearch] = useState(defaultDestination);
  const [submitState, setSubmitState] = useState<
    "idle" | "submitting" | "success" | "unconfigured" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const hasTrackedBegin = useRef(false);
  const [attribution, setAttribution] = useState<AttributionData | null>(null);

  const formConfigured = isEnquiryFormConfigured();

  const popularDestinations = useMemo(
    () =>
      POPULAR_SLUGS.map((slug) =>
        allDestinations.find((d) => d.slug === slug)
      ).filter((d): d is NonNullable<typeof d> => Boolean(d)),
    []
  );

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      destination: defaultDestination,
      holidayType: defaultHolidayType,
      travelMonth: defaultMonth,
      departureDate: "",
      flexibleDates: true,
      adults: defaultAdults,
      children: 0,
      infants: 0,
      budgetPerPerson: "",
      fullName: "",
      phone: "",
      email: "",
      message: "",
      consent: false,
    },
  });

  useEffect(() => {
    setAttribution(getAttributionData());
  }, []);

  useEffect(() => {
    if (defaultDestination) {
      setValue("destination", defaultDestination);
      setDestinationSearch(defaultDestination);
    }
  }, [defaultDestination, setValue]);

  useEffect(() => {
    if (defaultHolidayType) setValue("holidayType", defaultHolidayType);
  }, [defaultHolidayType, setValue]);

  useEffect(() => {
    if (defaultMonth) setValue("travelMonth", defaultMonth);
  }, [defaultMonth, setValue]);

  const selectedDestination = watch("destination");
  const selectedHolidayType = watch("holidayType");
  const selectedMonth = watch("travelMonth");
  const flexibleDates = watch("flexibleDates");
  const adults = watch("adults");
  const children = watch("children");
  const infants = watch("infants");
  const selectedBudget = watch("budgetPerPerson");

  const filteredDestinations = useMemo(() => {
    const query = destinationSearch.trim().toLowerCase();
    if (!query) return [];
    return allDestinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(query) ||
          d.country?.toLowerCase().includes(query)
      )
      .slice(0, 6);
  }, [destinationSearch]);

  const markBegin = () => {
    if (!hasTrackedBegin.current) {
      hasTrackedBegin.current = true;
      trackEvent("begin_enquiry", { source: sourceLabel });
    }
  };

  const goToStep = (target: number) => {
    setDirection(target >= step ? 1 : -1);
    setStep(target);
  };

  const handleNext = async () => {
    markBegin();
    const fieldsToValidate = stepFields[step] as FieldPath<EnquiryFormValues>[];
    const valid = await trigger(fieldsToValidate);
    if (valid && step < 6) {
      goToStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) goToStep(step - 1);
  };

  const buildContextualWhatsApp = (values?: Partial<EnquiryFormValues>) => {
    const dest =
      values?.destination || selectedDestination || "an international holiday";
    const month = values?.travelMonth || selectedMonth;
    const type = values?.holidayType || selectedHolidayType;
    const parts = [`Hi Travel Gurukuls, I would like a quote for ${dest}.`];
    if (type) parts.push(`Holiday type: ${type}.`);
    if (month) parts.push(`Preferred month: ${month}.`);
    parts.push(
      `Travellers: ${values?.adults ?? adults} adults${
        (values?.children ?? children) > 0
          ? `, ${values?.children ?? children} children`
          : ""
      }${
        (values?.infants ?? infants) > 0
          ? `, ${values?.infants ?? infants} infants`
          : ""
      }.`
    );
    if (values?.budgetPerPerson || selectedBudget) {
      parts.push(
        `Approx budget: ${values?.budgetPerPerson || selectedBudget} per person.`
      );
    }
    return buildWhatsAppUrl(parts.join(" "));
  };

  const onSubmit = async (values: EnquiryFormValues) => {
    if (submitState === "submitting") return;

    trackEvent("submit_enquiry", {
      source: sourceLabel,
      destination: values.destination,
      holiday_type: values.holidayType,
    });

    if (!formConfigured) {
      setSubmitState("unconfigured");
      return;
    }

    setSubmitState("submitting");
    setErrorMessage("");

    try {
      const payload = {
        ...values,
        formSource: sourceLabel,
        _subject: `New Travel Enquiry — ${values.destination} (${values.fullName})`,
        ...(attribution
          ? {
              landingPage: attribution.landingPage,
              referrer: attribution.referrer,
              utmSource: attribution.utmSource,
              utmMedium: attribution.utmMedium,
              utmCampaign: attribution.utmCampaign,
              utmTerm: attribution.utmTerm,
              utmContent: attribution.utmContent,
              gclid: attribution.gclid,
              fbclid: attribution.fbclid,
            }
          : {}),
      };

      const response = await fetch(ENQUIRY_FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        let detail =
          "We could not send your enquiry right now. Please try again or reach us on WhatsApp.";
        try {
          const data = (await response.json()) as {
            error?: string;
            errors?: { message?: string }[];
          };
          if (data?.error) detail = data.error;
          else if (data?.errors?.[0]?.message) detail = data.errors[0].message;
        } catch {
          // Keep default user-friendly message
        }
        setErrorMessage(detail);
        setSubmitState("error");
        return;
      }

      setSubmitState("success");
      trackEvent("generate_lead", {
        source: sourceLabel,
        destination: values.destination,
        holiday_type: values.holidayType,
      });
    } catch {
      setErrorMessage(
        "A network error prevented your enquiry from being sent. Please check your connection or message us directly on WhatsApp."
      );
      setSubmitState("error");
    }
  };

  if (submitState === "success") {
    return (
      <div className="bg-white rounded-2xl border border-[#E8E6E2] p-8 sm:p-10 text-center shadow-[0_14px_44px_rgba(23,43,61,0.06)]">
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-5">
          <Check className="w-7 h-7 text-emerald-600" />
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl text-[#172B3D]">
          Thank You — Enquiry Received
        </h3>
        <p className="mt-3 text-sm sm:text-base text-[#70757A] max-w-md mx-auto leading-relaxed">
          Our Delhi desk has received your preferences for{" "}
          <span className="font-semibold text-[#172B3D]">
            {selectedDestination || "your upcoming trip"}
          </span>{" "}
          and will reach out shortly with tailored options.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={buildContextualWhatsApp()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("click_whatsapp", { location: "enquiry_success" })
            }
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Continue on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              reset();
              setDestinationSearch("");
              setStep(1);
              setSubmitState("idle");
            }}
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-md border border-[#E8E6E2] px-6 py-3 text-sm font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
          >
            Plan Another Trip
          </button>
        </div>
      </div>
    );
  }

  if (submitState === "unconfigured") {
    return (
      <div className="bg-white rounded-2xl border border-[#F07828]/40 p-7 sm:p-9 shadow-sm">
        <div className="flex items-start gap-3.5">
          <span className="shrink-0 w-10 h-10 rounded-full bg-[#FEF3EA] flex items-center justify-center">
            <Info className="w-5 h-5 text-[#F07828]" />
          </span>
          <div className="space-y-3">
            <h3 className="font-serif text-2xl text-[#172B3D]">
              Online Form Endpoint Not Connected Yet
            </h3>
            <p className="text-sm leading-relaxed text-[#70757A]">
              Your enquiry details were validated, but no third-party form
              service has been configured on this deployment yet. Because this
              website does not falsely report submissions, your enquiry has{" "}
              <strong className="text-[#172B3D]">not been sent</strong> via email.
            </p>
            <p className="text-xs text-[#70757A] bg-[#FAF8F4] border border-[#E8E6E2] rounded-lg p-3 font-mono break-all">
              Site owner: set NEXT_PUBLIC_ENQUIRY_FORM_ENDPOINT (Formspree / Getform URL)
            </p>
            <p className="text-sm text-[#252525] font-medium pt-1">
              Send your exact trip summary instantly via WhatsApp or phone:
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <a
                href={buildContextualWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_whatsapp", {
                    location: "enquiry_unconfigured",
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1FB858] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={siteConfig.phone.href}
                onClick={() =>
                  trackEvent("click_call", { location: "enquiry_unconfigured" })
                }
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#172B3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#223B52] transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call {siteConfig.phone.display}</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitState("idle")}
                className="inline-flex items-center justify-center rounded-md border border-[#E8E6E2] px-5 py-3 text-sm font-semibold text-[#172B3D] hover:border-[#172B3D] transition-colors"
              >
                Back to Form
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const progressPercent = Math.round((step / 6) * 100);
  const summaryChips = [
    selectedDestination
      ? { step: 1, label: selectedDestination }
      : null,
    selectedHolidayType
      ? { step: 2, label: selectedHolidayType }
      : null,
    selectedMonth ? { step: 3, label: selectedMonth } : null,
    step > 4
      ? {
          step: 4,
          label: `${adults} ${adults === 1 ? "Adult" : "Adults"}${
            children > 0 ? `, ${children} Kids` : ""
          }`,
        }
      : null,
    selectedBudget ? { step: 5, label: selectedBudget } : null,
  ].filter((x): x is { step: number; label: string } => Boolean(x));

  return (
    <div className="bg-white rounded-2xl border border-[#E8E6E2] shadow-[0_18px_52px_rgba(23,43,61,0.07)] overflow-hidden">
      {/* Top Progress Strip */}
      <div className="h-1 w-full bg-[#F2EEE6]">
        <motion.div
          className="h-full bg-[#F07828]"
          initial={false}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>

      {/* Header & Interactive Stepper */}
      <div
        className={`border-b border-[#E8E6E2] bg-[#FAF8F4]/70 ${
          compact ? "px-5 py-4" : "px-6 sm:px-9 py-5"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#70757A]">
            Step {step} of 6{" "}
            <span className="mx-1.5 text-[#D5D1C8]">/</span>
            <span className="text-[#172B3D]">{STEP_META[step - 1].title}</span>
          </p>
          <span className="text-xs font-semibold text-[#F07828] tabular-nums">
            {progressPercent}%
          </span>
        </div>

        {/* Clean Step Indicator Pills */}
        <div className="hidden sm:grid grid-cols-6 gap-2 mt-4">
          {STEP_META.map((item) => {
            const Icon = item.icon;
            const isCompleted = item.id < step;
            const isCurrent = item.id === step;
            return (
              <button
                key={item.id}
                type="button"
                disabled={item.id > step}
                onClick={() => item.id < step && goToStep(item.id)}
                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[11px] font-semibold transition-all ${
                  isCurrent
                    ? "bg-[#172B3D] text-white shadow-sm"
                    : isCompleted
                    ? "bg-white border border-[#E8E6E2] text-[#172B3D] hover:border-[#F07828] cursor-pointer"
                    : "text-[#70757A]/60 cursor-default"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                    isCurrent
                      ? "bg-[#F07828] text-white"
                      : isCompleted
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-[#E8E6E2]/80 text-[#70757A]"
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-3 h-3" />
                  ) : (
                    <Icon className="w-3 h-3" />
                  )}
                </span>
                <span className="truncate">{item.title}</span>
              </button>
            );
          })}
        </div>

        {/* Live Selection Summary Chips (clickable to jump back) */}
        {summaryChips.length > 0 && (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
            {summaryChips.map((chip) => (
              <button
                key={chip.step}
                type="button"
                onClick={() => goToStep(chip.step)}
                className="inline-flex items-center gap-1 rounded-full bg-white border border-[#E8E6E2] hover:border-[#F07828] px-2.5 py-1 text-[11px] font-medium text-[#172B3D] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#F07828]" />
                <span>{chip.label}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Animated Form Body */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className={compact ? "p-5 sm:p-6" : "p-6 sm:p-9 lg:p-10"}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: direction * 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -18 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* STEP 1: DESTINATION — Visual Photo Picker */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    Where would you like to go?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    Search any country or city, or tap a popular destination below.
                  </p>
                </div>

                {/* Search Box */}
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#70757A]" />
                  <input
                    type="text"
                    value={destinationSearch}
                    onChange={(e) => {
                      markBegin();
                      setDestinationSearch(e.target.value);
                      setValue("destination", e.target.value, {
                        shouldValidate: false,
                      });
                    }}
                    placeholder="Type a destination (e.g., Bali, Switzerland, Vietnam)"
                    aria-label="Search destination"
                    className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] pl-11 pr-4 py-3.5 text-sm text-[#172B3D] placeholder:text-[#70757A] focus:bg-white focus:border-[#F07828] focus:ring-2 focus:ring-[#F07828]/15 outline-none transition-all"
                  />
                </div>

                {/* Search Results */}
                {filteredDestinations.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {filteredDestinations.map((dest) => {
                      const active = selectedDestination === dest.name;
                      return (
                        <button
                          key={dest.slug}
                          type="button"
                          onClick={() => {
                            markBegin();
                            setValue("destination", dest.name, {
                              shouldValidate: true,
                            });
                            setDestinationSearch(dest.name);
                          }}
                          className={`flex items-center gap-2.5 rounded-xl border p-2 text-left transition-all ${
                            active
                              ? "border-[#F07828] bg-[#FEF3EA] ring-1 ring-[#F07828]"
                              : "border-[#E8E6E2] bg-white hover:border-[#172B3D]"
                          }`}
                        >
                          <span className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 bg-[#E8E6E2]">
                            <Image
                              src={dest.image}
                              alt=""
                              fill
                              sizes="36px"
                              className="object-cover"
                            />
                          </span>
                          <span className="text-xs font-semibold text-[#172B3D] truncate">
                            {dest.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Visual Popular Destination Photo Cards */}
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#70757A] mb-3">
                    Popular Picks
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {popularDestinations.map((dest) => {
                      const active = selectedDestination === dest.name;
                      return (
                        <button
                          key={dest.slug}
                          type="button"
                          onClick={() => {
                            markBegin();
                            setValue("destination", dest.name, {
                              shouldValidate: true,
                            });
                            setDestinationSearch(dest.name);
                          }}
                          className={`group relative aspect-[4/3] rounded-xl overflow-hidden text-left transition-all ${
                            active
                              ? "ring-2 ring-[#F07828] ring-offset-2"
                              : "hover:opacity-95"
                          }`}
                        >
                          <Image
                            src={dest.image}
                            alt={dest.imageAlt}
                            fill
                            sizes="(max-width: 640px) 50vw, 18vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div
                            className={`absolute inset-0 transition-colors ${
                              active
                                ? "bg-[#172B3D]/55"
                                : "bg-gradient-to-t from-[#0F1D2B]/85 via-[#0F1D2B]/20 to-transparent"
                            }`}
                          />
                          {active && (
                            <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[#F07828] text-white flex items-center justify-center shadow">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                          <span className="absolute inset-x-0 bottom-0 p-2.5 text-xs font-semibold text-white leading-tight">
                            {dest.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Not decided yet option */}
                  <button
                    type="button"
                    onClick={() => {
                      markBegin();
                      setValue("destination", "Not decided yet", {
                        shouldValidate: true,
                      });
                      setDestinationSearch("");
                    }}
                    className={`mt-3 w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                      selectedDestination === "Not decided yet"
                        ? "border-[#F07828] bg-[#FEF3EA] text-[#172B3D]"
                        : "border-dashed border-[#D5D1C8] bg-[#FAF8F4] text-[#252525] hover:border-[#172B3D]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-sm font-medium">
                      <Compass className="w-4 h-4 text-[#F07828]" />
                      <span>Not decided yet — suggest the best option for me</span>
                    </span>
                    {selectedDestination === "Not decided yet" && (
                      <Check className="w-4 h-4 text-[#F07828] shrink-0" />
                    )}
                  </button>
                </div>

                {errors.destination && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.destination.message}
                  </p>
                )}
              </div>
            )}

            {/* STEP 2: HOLIDAY TYPE */}
            {step === 2 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    What kind of trip is this?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    Helps us suggest the right pace, hotels, and experiences.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {holidayTypeOptions.map((opt) => {
                    const active = selectedHolidayType === opt.label;
                    const Icon = HOLIDAY_ICON_MAP[opt.value] || Sparkles;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() =>
                          setValue("holidayType", opt.label, {
                            shouldValidate: true,
                          })
                        }
                        className={`flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all ${
                          active
                            ? "border-[#F07828] bg-[#FEF3EA] ring-1 ring-[#F07828]"
                            : "border-[#E8E6E2] bg-[#FAF8F4]/70 hover:border-[#172B3D] hover:bg-white"
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            active
                              ? "bg-[#F07828] text-white"
                              : "bg-white border border-[#E8E6E2] text-[#172B3D]"
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-semibold text-[#172B3D]">
                            {opt.label}
                          </span>
                          <span className="block text-xs text-[#70757A] mt-0.5">
                            {HOLIDAY_HINT_MAP[opt.value]}
                          </span>
                        </span>
                        {active && (
                          <Check className="w-4 h-4 text-[#F07828] shrink-0 mt-1" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {errors.holidayType && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.holidayType.message}
                  </p>
                )}
              </div>
            )}

            {/* STEP 3: TRAVEL DATES */}
            {step === 3 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    When are you planning to travel?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    Pick a preferred month. Exact dates are optional.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {travelMonths.map((month) => {
                    const active = selectedMonth === month;
                    return (
                      <button
                        key={month}
                        type="button"
                        onClick={() =>
                          setValue("travelMonth", month, { shouldValidate: true })
                        }
                        className={`rounded-xl border px-3 py-3 text-xs sm:text-sm font-medium transition-all ${
                          active
                            ? "bg-[#172B3D] border-[#172B3D] text-white shadow-sm"
                            : "bg-[#FAF8F4] border-[#E8E6E2] text-[#252525] hover:border-[#F07828] hover:bg-white"
                        }`}
                      >
                        {month}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <label
                      htmlFor="enquiry-departure-date"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#70757A] mb-2"
                    >
                      Exact departure date (optional)
                    </label>
                    <input
                      id="enquiry-departure-date"
                      type="date"
                      {...register("departureDate")}
                      className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <label className="flex items-center gap-3 w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3.5 cursor-pointer hover:border-[#172B3D] transition-colors">
                      <input
                        type="checkbox"
                        checked={flexibleDates}
                        onChange={(e) =>
                          setValue("flexibleDates", e.target.checked)
                        }
                        className="w-4 h-4 accent-[#F07828]"
                      />
                      <span className="text-sm font-medium text-[#172B3D]">
                        My travel dates are flexible
                      </span>
                    </label>
                  </div>
                </div>

                {errors.travelMonth && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.travelMonth.message}
                  </p>
                )}
              </div>
            )}

            {/* STEP 4: TRAVELLERS */}
            {step === 4 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    Who is travelling?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    Helps us pick the right room configurations and vehicles.
                  </p>
                </div>
                <div className="divide-y divide-[#E8E6E2] border border-[#E8E6E2] rounded-xl overflow-hidden bg-white">
                  {[
                    {
                      key: "adults" as const,
                      label: "Adults",
                      hint: "Age 12+",
                      val: adults,
                      min: 1,
                    },
                    {
                      key: "children" as const,
                      label: "Children",
                      hint: "Age 2–11",
                      val: children,
                      min: 0,
                    },
                    {
                      key: "infants" as const,
                      label: "Infants",
                      hint: "Under 2",
                      val: infants,
                      min: 0,
                    },
                  ].map((row) => (
                    <div
                      key={row.key}
                      className="flex items-center justify-between px-5 py-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#172B3D]">
                          {row.label}
                        </p>
                        <p className="text-xs text-[#70757A]">{row.hint}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <button
                          type="button"
                          aria-label={`Decrease ${row.label}`}
                          onClick={() =>
                            setValue(
                              row.key,
                              Math.max(row.min, Number(row.val) - 1),
                              { shouldValidate: true }
                            )
                          }
                          className="w-9 h-9 rounded-full border border-[#E8E6E2] bg-[#FAF8F4] flex items-center justify-center text-[#172B3D] hover:border-[#F07828] hover:text-[#F07828] font-semibold transition-colors"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-base font-semibold text-[#172B3D] tabular-nums">
                          {row.val}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${row.label}`}
                          onClick={() =>
                            setValue(row.key, Number(row.val) + 1, {
                              shouldValidate: true,
                            })
                          }
                          className="w-9 h-9 rounded-full border border-[#E8E6E2] bg-[#FAF8F4] flex items-center justify-center text-[#172B3D] hover:border-[#F07828] hover:text-[#F07828] font-semibold transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {errors.adults && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.adults.message}
                  </p>
                )}
              </div>
            )}

            {/* STEP 5: BUDGET */}
            {step === 5 && (
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    Approximate budget per person?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    A rough range lets us shortlist realistic hotels and flight
                    options right away.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {budgetOptions.map((option) => {
                    const active = selectedBudget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() =>
                          setValue("budgetPerPerson", option, {
                            shouldValidate: true,
                          })
                        }
                        className={`flex items-center justify-between rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                          active
                            ? "border-[#F07828] bg-[#FEF3EA] text-[#172B3D] ring-1 ring-[#F07828]"
                            : "border-[#E8E6E2] bg-[#FAF8F4] text-[#252525] hover:border-[#172B3D] hover:bg-white"
                        }`}
                      >
                        <span>{option}</span>
                        {active && (
                          <Check className="w-4 h-4 text-[#F07828] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {errors.budgetPerPerson && (
                  <p
                    role="alert"
                    className="text-xs font-medium text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.budgetPerPerson.message}
                  </p>
                )}
              </div>
            )}

            {/* STEP 6: CONTACT DETAILS */}
            {step === 6 && (
              <div className="space-y-4">
                <div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#172B3D]">
                    Where should we send your quote?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#70757A]">
                    No spam — just tailored options from our Roop Nagar, Delhi
                    desk.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="enquiry-full-name"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#70757A] mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-full-name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      {...register("fullName")}
                      className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#70757A] mb-1.5"
                    >
                      Mobile Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 98XXX XXXXX"
                      {...register("phone")}
                      className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#70757A] mb-1.5"
                  >
                    Email Address *
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#70757A] mb-1.5"
                  >
                    Additional Notes (optional)
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={3}
                    placeholder="Departure city, preferred hotels, special occasions, or visa questions..."
                    {...register("message")}
                    className="w-full rounded-xl border border-[#E8E6E2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#252525] focus:bg-white focus:border-[#F07828] outline-none resize-none"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    className="mt-0.5 w-4 h-4 accent-[#F07828] shrink-0"
                  />
                  <span className="text-xs leading-relaxed text-[#70757A]">
                    I agree to be contacted by Travel Gurukuls regarding this
                    enquiry and have read the{" "}
                    <Link
                      href="/privacy-policy"
                      className="text-[#172B3D] underline hover:text-[#F07828]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
                {errors.consent && (
                  <p
                    role="alert"
                    className="text-xs text-red-600 flex items-center gap-1.5"
                  >
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.consent.message}
                  </p>
                )}

                {submitState === "error" && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700"
                  >
                    {errorMessage}
                  </div>
                )}

                {!formConfigured && (
                  <p className="text-xs text-[#70757A] bg-[#FEF3EA] border border-[#F07828]/25 rounded-xl px-3.5 py-2.5 flex items-start gap-2">
                    <Info className="w-4 h-4 text-[#F07828] shrink-0 mt-0.5" />
                    <span>
                      Note: The online form service is awaiting endpoint setup.
                      Clicking submit will validate your details and let you send
                      them directly on WhatsApp.
                    </span>
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer Controls */}
        <div className="mt-8 pt-5 border-t border-[#E8E6E2] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleBack}
            disabled={step === 1}
            className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
              step === 1
                ? "text-[#70757A]/40 cursor-not-allowed"
                : "border border-[#E8E6E2] text-[#172B3D] hover:border-[#172B3D]"
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {step < 6 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-md bg-[#172B3D] px-6 py-3 text-sm font-semibold text-white hover:bg-[#F07828] transition-colors"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={submitState === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F07828] px-7 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#D96518] disabled:opacity-70 transition-colors"
            >
              {submitState === "submitting" ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <span>Get My Free Travel Quote</span>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
