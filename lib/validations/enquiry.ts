import { z } from "zod";

export const holidayTypeOptions = [
  { value: "honeymoon", label: "Honeymoon" },
  { value: "family", label: "Family Vacation" },
  { value: "friends", label: "Friends Trip" },
  { value: "luxury", label: "Luxury Holiday" },
  { value: "adventure", label: "Adventure" },
  { value: "corporate", label: "Corporate" },
  { value: "other", label: "Other" },
] as const;

export const budgetOptions = [
  "Below ₹30,000",
  "₹30,000–₹50,000",
  "₹50,000–₹75,000",
  "₹75,000–₹1,00,000",
  "₹1,00,000–₹1,50,000",
  "Above ₹1,50,000",
  "Not decided",
] as const;

export const travelMonths = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
  "Flexible / Not sure yet",
] as const;

export const enquirySchema = z.object({
  // Step 1: Destination
  destination: z
    .string()
    .trim()
    .min(2, "Please select a destination or choose 'Not decided yet'."),
  // Step 2: Holiday type
  holidayType: z
    .string()
    .trim()
    .min(1, "Please select your preferred holiday type."),
  // Step 3: Travel dates
  travelMonth: z
    .string()
    .trim()
    .min(1, "Please select your preferred travel month."),
  departureDate: z.string().optional(),
  flexibleDates: z.boolean().default(true),
  // Step 4: Travellers
  adults: z.coerce
    .number()
    .int()
    .min(1, "At least 1 adult traveller is required.")
    .max(50, "For groups over 50, please note it in the message."),
  children: z.coerce.number().int().min(0).max(30).default(0),
  infants: z.coerce.number().int().min(0).max(15).default(0),
  // Step 5: Budget per person
  budgetPerPerson: z
    .string()
    .trim()
    .min(1, "Please select an approximate budget range."),
  // Step 6: Contact information
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name is too long."),
  phone: z
    .string()
    .trim()
    .regex(
      /^[+]?[\d\s\-()]{8,20}$/,
      "Please enter a valid mobile number (including country code if outside India)."
    ),
  email: z.string().trim().email("Please enter a valid email address."),
  message: z.string().trim().max(1500, "Message is too long.").optional(),
  consent: z.boolean().refine((val) => val === true, {
    message: "Please agree to the Privacy Policy to submit your enquiry.",
  }),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const stepFields: Record<number, (keyof EnquiryFormValues)[]> = {
  1: ["destination"],
  2: ["holidayType"],
  3: ["travelMonth", "departureDate", "flexibleDates"],
  4: ["adults", "children", "infants"],
  5: ["budgetPerPerson"],
  6: ["fullName", "phone", "email", "message", "consent"],
};
