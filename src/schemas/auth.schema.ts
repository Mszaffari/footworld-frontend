import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .email("Please enter a valid email address."),

  password: z
    .string()
    .min(8, "Password must contain at least 8 characters."),
});

export type LoginFormData = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(3, "Full name must contain at least 3 characters."),

    email: z
      .email("Please enter a valid email address."),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters."),

    confirmPassword: z
      .string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match.",
  });

export type RegisterFormData = z.infer<typeof registerSchema>;