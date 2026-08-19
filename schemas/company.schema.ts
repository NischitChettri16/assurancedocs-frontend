import { z } from "zod";

export const CompanySchema = z.object({
  id: z.string().uuid(),

  name: z.string(),
});

export type Company = z.infer<
  typeof CompanySchema
>;