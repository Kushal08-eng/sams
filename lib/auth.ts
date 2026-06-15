import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const TOKEN_EXPIRY = '7d';
const RESET_TOKEN_EXPIRY = '1h';

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

/**
 * Generate a JWT token for authentication
 * @param userId - User ID
 * @param email - User email
 * @param role - User role
 * @returns JWT token string
 */
export function generateToken(userId: string, email: string, role: string): string {
  return jwt.sign(
    {
      userId,
      email,
      role,
    },
    JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: TOKEN_EXPIRY,
    }
  );
}

/**
 * Generate a reset token with short expiry for password reset
 * @param userId - User ID
 * @param email - User email
 * @returns Reset token string
 */
export function generateResetToken(userId: string, email: string): string {
  return jwt.sign(
    {
      userId,
      email,
      type: 'reset',
    },
    JWT_SECRET,
    {
      algorithm: 'HS256',
      expiresIn: RESET_TOKEN_EXPIRY,
    }
  );
}

/**
 * Verify a JWT token and return the payload
 * @param token - JWT token string
 * @returns JWTPayload if valid, null if invalid
 */
export function verifyToken(token: string): JWTPayload | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256'],
    }) as JWTPayload;
    return decoded;
  } catch {
    return null;
  }
}

/**
 * Hash a password using bcrypt
 * @param password - Plain text password
 * @returns Hashed password
 */
export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
}

/**
 * Verify a password against its hash
 * @param password - Plain text password
 * @param hash - Bcrypt hash
 * @returns True if password matches hash
 */
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
