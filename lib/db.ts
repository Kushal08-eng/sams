import { PrismaClient } from '@prisma/client';

let prismaInstance: PrismaClient | null = null;

function getPrismaClient() {
  if (!prismaInstance && process.env.DATABASE_URL) {
    try {
      prismaInstance = new PrismaClient({
        log: process.env.NODE_ENV === 'development' ? ['error'] : [],
      });
    } catch (error) {
      console.warn('Failed to initialize PrismaClient:', error);
      return null;
    }
  }
  return prismaInstance;
}

export const prisma = new Proxy({} as PrismaClient, {
  get: (_, prop) => {
    const client = getPrismaClient();
    if (client) {
      return (client as any)[prop];
    }
    // Return a no-op function for methods
    if (typeof prop === 'string' && !prop.startsWith('$')) {
      return () => Promise.resolve(null);
    }
    return undefined;
  },
}) as PrismaClient;

export const db = prisma;
