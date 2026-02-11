import zod from "zod";

export const registerUserSchema = zod.object({
  name: zod.string(),
  email: zod.string(),
  password: zod.string(),
  role: zod.string().optional(),
});

export type RegisterUserDTO = zod.infer<typeof registerUserSchema>;
