import { PrismaClient } from "../generated/prisma/client";
import {PrismaPg} from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const globalForPrisma = global as typeof globalThis & {
  prisma: PrismaClient | null;
};

export const prisma: PrismaClient = 
    globalForPrisma.prisma ?? new PrismaClient({
        adapter,
    });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;