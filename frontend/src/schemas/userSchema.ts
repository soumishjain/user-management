import { z } from "zod";

export const userSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Name is required")
    .max(100, "Name is too long"),

  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .email("Invalid email address")
    .max(255, "Email is too long"),

  phone: z
    .string()
    .regex(/^[0-9]{10}$/, "Phone must contain 10 digits")
    .or(z.literal("")),

  role: z.enum(["ADMIN", "USER"]),

  status: z.enum(["ACTIVE", "INACTIVE"]),
});

export type UserFormValues = z.infer<typeof userSchema>;