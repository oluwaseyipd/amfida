import { z } from "zod";

function isPositiveWholeNumber(value: string): boolean {
  if (!/^\d+$/.test(value)) return false;
  return Number(value) > 0;
}

function isNonNegativeWholeNumber(value: string): boolean {
  return /^\d+$/.test(value);
}

export const newListingSchema = z.object({
  title: z
    .string()
    .trim()
    .min(6, "Enter a clear hostel title (at least 6 characters)."),
  description: z
    .string()
    .trim()
    .min(20, "Describe the room, water, power, and compound in at least 20 characters."),
  university: z
    .string()
    .trim()
    .min(2, "Enter the nearest university name."),
  area: z
    .string()
    .trim()
    .min(2, "Enter the area or neighborhood, such as Main Gate."),
  address: z
    .string()
    .trim()
    .min(5, "Enter the street address students will visit for inspection."),
  distance_minutes: z
    .string()
    .trim()
    .refine(
      (value) => isPositiveWholeNumber(value) && Number(value) <= 180,
      "Enter walking distance in whole minutes between 1 and 180."
    ),
  rent_naira: z
    .string()
    .trim()
    .refine(
      isPositiveWholeNumber,
      "Enter annual rent in whole naira using digits only (for example: 350000)."
    ),
  caution_fee_naira: z
    .string()
    .trim()
    .refine(
      isNonNegativeWholeNumber,
      "Enter caution fee in whole naira (use 0 if none)."
    ),
  agency_fee_naira: z
    .string()
    .trim()
    .refine(
      isNonNegativeWholeNumber,
      "Enter agency fee in whole naira (use 0 if none)."
    ),
  inspection_fee_naira: z
    .string()
    .trim()
    .refine(
      isPositiveWholeNumber,
      "Enter inspection fee in whole naira using digits only (for example: 5000)."
    ),
  amenities: z
    .string()
    .trim()
    .min(3, "List at least one amenity separated by commas (for example: Borehole water, Prepaid meter)."),
  house_rules: z
    .string()
    .trim()
    .min(3, "List at least one house rule separated by commas or new lines."),
});

export type NewListingFormValues = z.infer<typeof newListingSchema>;
