import { z } from "zod";

const oneLine = (max: number) =>
  z
    .string()
    .transform((value) => value.replace(/[\r\n]+/g, " ").trim())
    .pipe(z.string().min(1).max(max));

export const contactSchema = z.object({
  name: oneLine(100),
  email: z.email().max(200),
  subject: oneLine(150),
  message: z.string().trim().min(10).max(5000),
  company: z.string().max(200).optional(), // honeypot: people never see this field
});
