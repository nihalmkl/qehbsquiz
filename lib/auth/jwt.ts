
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';


const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function createToken(payload: { username: string; role: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('2h') 
    .sign(secret);
}

export async function verifyToken(token: string) {
  try {
    const { payload } = await jwtVerify(token, secret);
    return payload;
  } catch (error) {
    return null;
  }
}