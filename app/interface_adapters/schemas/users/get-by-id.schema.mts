import zod from "zod";

export const getUserSchema = zod.object({
  id: zod.string(),
});
