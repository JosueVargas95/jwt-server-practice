import zod from "zod";
import { roles } from "../../../domain/enums/roles.enum.mjs";

export const updateUserSchema = zod.object({
  name: zod.string().optional(),
  email: zod.string().optional(),
  password: zod.string().optional(),
  role: zod.enum(roles).optional(),
});

export type UpdateUserDTO = zod.infer<typeof updateUserSchema>;
