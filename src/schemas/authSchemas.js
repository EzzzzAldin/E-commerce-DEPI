import { z } from "zod";

const loginSchema = z.object({
  email: z.email({ pattern: z.regexes.email }),
  password: z.string().min(1, "Password cannot be Empty").trim(),
});

export { loginSchema };
