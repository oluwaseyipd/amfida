import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address, such as name@university.edu.ng."),
  password: z
    .string()
    .min(8, "Enter a password with at least 8 characters."),
});

const baseRegisterFields = {
  full_name: z
    .string()
    .trim()
    .min(2, "Enter your full name (at least 2 characters)."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address, such as name@university.edu.ng."),
  phone: z
    .string()
    .trim()
    .min(1, "Enter your phone number.")
    .refine(
      (value) => value.replace(/\D/g, "").length >= 10,
      "Enter a phone number with at least 10 digits, such as 0803 123 4567."
    ),
  password: z
    .string()
    .min(8, "Use at least 8 characters for your password."),
};

export const studentRegisterSchema = z.object({
  ...baseRegisterFields,
  role: z.literal("student"),
  university: z
    .string()
    .trim()
    .min(2, "Enter your university name, such as University of Lagos."),
});

export const agentRegisterSchema = z.object({
  ...baseRegisterFields,
  role: z.literal("agent"),
  areas_covered: z
    .string()
    .trim()
    .min(2, "List at least one area you cover, such as Main Gate, Akoka."),
  agency_name: z.string().trim().optional(),
});

export const registerSchema = z.discriminatedUnion("role", [
  studentRegisterSchema,
  agentRegisterSchema,
]);

export type LoginFormValues = z.infer<typeof loginSchema>;
export type StudentRegisterFormValues = z.infer<typeof studentRegisterSchema>;
export type AgentRegisterFormValues = z.infer<typeof agentRegisterSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
