import { jwtVerify, SignJWT } from "jose";
import { env } from "../../../config/config.mjs";
import { randomBytes, randomUUID } from "crypto";

interface IAccessToken {
  id: string;
  name: string;
  email: string;
  role: string;
}

const secret = new TextEncoder().encode(env.secretToken);

export async function signAccessToken(data: IAccessToken): Promise<string> {
  const accessToken = await new SignJWT({ data })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("urn:example:issuer")
    .setAudience("urn:example:audience")
    .setExpirationTime("15m")
    .sign(secret);

  return accessToken;
}

export async function signRefreshToken(): Promise<string> {
  return (
    randomUUID({ disableEntropyCache: true }) + randomBytes(32).toString("hex")
  );
}

export async function verifyToken(token: string) {
  const { payload } = await jwtVerify(token, secret);
  return payload;
}
