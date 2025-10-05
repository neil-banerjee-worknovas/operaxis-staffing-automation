import jwt from 'jsonwebtoken';
import crypto from 'crypto';

// JWT configuration
const ACCESS_TOKEN_SECRET = process.env.JWT_ACCESS_SECRET || crypto.randomBytes(64).toString('hex');
const REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_SECRET || crypto.randomBytes(64).toString('hex');
const ACCESS_TOKEN_EXPIRY = '15m'; // 15 minutes
const REFRESH_TOKEN_EXPIRY = '30d'; // 30 days

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export interface RefreshTokenPayload {
  userId: string;
  tokenId: string;
}

/**
 * Generate JWT access token for mobile authentication
 * @param userId - User ID
 * @param email - User email
 * @param role - User role
 * @returns JWT access token (15min expiry)
 */
export function generateAccessToken(userId: string, email: string, role: string): string {
  const payload: TokenPayload = {
    userId,
    email,
    role,
  };

  return jwt.sign(payload, ACCESS_TOKEN_SECRET, {
    expiresIn: ACCESS_TOKEN_EXPIRY,
  });
}

/**
 * Generate JWT refresh token for mobile authentication
 * @param userId - User ID
 * @param tokenId - Unique token ID for tracking
 * @returns JWT refresh token (30 day expiry)
 */
export function generateRefreshToken(userId: string, tokenId: string): string {
  const payload: RefreshTokenPayload = {
    userId,
    tokenId,
  };

  return jwt.sign(payload, REFRESH_TOKEN_SECRET, {
    expiresIn: REFRESH_TOKEN_EXPIRY,
  });
}

/**
 * Verify JWT access token
 * @param token - JWT access token
 * @returns Token payload if valid, null if invalid
 */
export function verifyAccessToken(token: string): TokenPayload | null {
  try {
    const payload = jwt.verify(token, ACCESS_TOKEN_SECRET) as TokenPayload;
    return payload;
  } catch (error) {
    return null;
  }
}

/**
 * Verify JWT refresh token
 * @param token - JWT refresh token
 * @returns Token payload if valid, null if invalid
 */
export function verifyRefreshToken(token: string): RefreshTokenPayload | null {
  try {
    const payload = jwt.verify(token, REFRESH_TOKEN_SECRET) as RefreshTokenPayload;
    return payload;
  } catch (error) {
    return null;
  }
}

/**
 * Generate temporary 2FA setup token (5min expiry)
 * @param userId - User ID
 * @returns Temporary token for 2FA verification
 */
export function generate2FASetupToken(userId: string): string {
  const payload = { userId, purpose: '2fa-setup' };
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: '5m' });
}

/**
 * Verify temporary 2FA setup token
 * @param token - Temporary 2FA token
 * @returns userId if valid, null if invalid
 */
export function verify2FASetupToken(token: string): string | null {
  try {
    const payload = jwt.verify(token, ACCESS_TOKEN_SECRET) as any;
    if (payload.purpose === '2fa-setup') {
      return payload.userId;
    }
    return null;
  } catch (error) {
    return null;
  }
}

/**
 * Get token expiration time in seconds
 * @param token - JWT token
 * @returns Expiration time in seconds, or null if invalid
 */
export function getTokenExpiration(token: string): number | null {
  try {
    const decoded = jwt.decode(token) as any;
    return decoded?.exp || null;
  } catch (error) {
    return null;
  }
}
