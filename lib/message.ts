import { z } from "zod";
import { inquiries } from "@/data/inquiries";
const line = (max: number) =>
  z
    .string()
    .trim()
    .min(2, "Enter at least two characters.")
    .max(max)
    .refine(
      (value) => !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(value),
      "Use a single line.",
    );
export const schema = z.strictObject({
  name: line(100),
  email: z
    .string()
    .trim()
    .max(254)
    .pipe(z.email("Enter a valid email address.")),
  subject: line(150),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(4000),
  category: z.enum(inquiries).optional(),
  website: z.literal("").optional(),
});
export type Message = z.infer<typeof schema>;
