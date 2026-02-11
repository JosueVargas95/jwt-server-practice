import { compare, genSalt, hash } from "bcrypt";

export async function hashPassword(password: string): Promise<string> {
  return await hash(password, await genSalt(10));
}

export async function comparePassword(
  password: string,
  userPassword: string
): Promise<boolean> {
  return await compare(password, userPassword);
}
