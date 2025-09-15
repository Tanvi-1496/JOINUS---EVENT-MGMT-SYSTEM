import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
  role: z.enum(["USER", "ORGANIZER", "ADMIN"], {
    required_error: "Please select a role",
  }),
})

export const signupSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Please enter a valid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    role: z.enum(["USER", "ORGANIZER", "ADMIN"], {
      required_error: "Please select a role",
    }),
    college: z.string().optional(),
    department: z.string().optional(),
    year: z.string().optional(),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Za-z]/, "Password must contain at least one letter")
      .regex(/[0-9]/, "Password must contain at least one number"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })
  .refine(
    (data) => {
      if (data.role === "USER" || data.role === "ORGANIZER") {
        return data.college && data.department
      }
      return true
    },
    {
      message: "College and department are required for students and organizers",
      path: ["college"],
    },
  )
  .refine(
    (data) => {
      if (data.role === "USER") {
        return data.year
      }
      return true
    },
    {
      message: "Year of study is required for students",
      path: ["year"],
    },
  )

export type LoginFormData = z.infer<typeof loginSchema>
export type SignupFormData = z.infer<typeof signupSchema>
