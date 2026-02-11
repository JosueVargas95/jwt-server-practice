import zod from "zod";

export const loginSchema = zod.object({
  email: zod.email(),
  password: zod.string(),
});

export type LoginDTO = zod.infer<typeof loginSchema>;
