import { PrismaClient } from './generated/prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// Create a function to initialize the prisma client
const getPrismaClient = (): PrismaClient => {
  if (typeof window !== 'undefined') {
    // Client-side fallback (should not be executed)
    return null as unknown as PrismaClient;
  }

  // Resolves pooled connection first, falling back to direct connection if needed
  const connectionString = 
    process.env.POSTGRES_PRISMA_URL ?? 
    process.env.DATABASE_URL ?? 
    process.env.POSTGRES_URL_NON_POOLING ?? 
    process.env.DIRECT_URL;

  if (!connectionString) {
    // If connection string is missing during build time or local dev, return a placeholder PrismaClient
    // to prevent crashing the dev build before configuration is done
    console.warn("⚠️ Database connection URL is missing. Prisma Client could not be fully initialized.");
    return new PrismaClient({
      adapter: new PrismaPg(new Pool()),
      log: ['error'],
    });
  }

  const pool = new Pool({ connectionString });
  const adapter = new PrismaPg(pool);

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });
};

export const prisma = globalForPrisma.prisma ?? getPrismaClient();

if (process.env.NODE_ENV !== 'production' && typeof window === 'undefined') {
  globalForPrisma.prisma = prisma;
}
