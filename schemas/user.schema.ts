import { z } from "zod";

import { CompanySchema } from "./company.schema";

export const UserSchema = z.object({
  id: z.string().uuid(),

  email: z.string().min(5,"Please enter a valid email."),

  first_name: z.string(),

  last_name: z.string(),

  role: z.enum([
    "SUPER_ADMIN",
    "COMPANY_ADMIN",
    "HR",
  ]),

  company:
    CompanySchema,
});

export type User = z.infer<
  typeof UserSchema
>;