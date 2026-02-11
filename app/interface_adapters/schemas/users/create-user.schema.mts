import zod from "zod";
import { role } from "../../../domain/enums/roles.enum.mjs";

export const createUserSchema = zod.object({
  name: zod.string(),
  email: zod.string(),
  password: zod.string(),
  role: zod.enum(role).optional(),
});

export type CreateUserDTO = zod.infer<typeof createUserSchema>;
