"use client";

import { useSearchParams } from "next/navigation";
import { MultiStepEnquiryForm } from "@/components/enquiry/MultiStepEnquiryForm";

export function ContactEnquirySection() {
  const searchParams = useSearchParams();

  const destination = searchParams.get("destination") || "";
  const holidayType = searchParams.get("type") || "";
  const month = searchParams.get("month") || "";
  const adultsParam = Number(searchParams.get("adults"));
  const defaultAdults =
    Number.isFinite(adultsParam) && adultsParam >= 1 ? Math.min(adultsParam, 50) : 2;

  return (
    <MultiStepEnquiryForm
      defaultDestination={destination}
      defaultHolidayType={holidayType}
      defaultMonth={month}
      defaultAdults={defaultAdults}
      sourceLabel="contact_page_multistep"
    />
  );
}
