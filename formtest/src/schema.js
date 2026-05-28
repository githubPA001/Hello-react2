import { z } from "zod";

export const registrationSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be at most 50 characters"),
  email: z.string().email("Enter a valid email address"),
  age: z.coerce
    .number({ invalid_type_error: "Age must be a number" })
    .int("Age must be a whole number")
    .min(18, "You must be at least 18")
    .max(120, "Enter a realistic age"),
  role: z.enum(["developer", "designer", "manager"], {
    errorMap: () => ({ message: "Select a role" }),
  }),
  bio: z
    .string()
    .max(200, "Bio must be at most 200 characters")
    .optional()
    .or(z.literal("")),
  terms: z.literal(true, {
    errorMap: () => ({ message: "You must accept the terms" }),
  }),
});
