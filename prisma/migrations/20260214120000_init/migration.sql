-- CreateEnum
CREATE TYPE "UserRole" AS ENUM ('CONSUMER', 'LISTER', 'ADMIN');
CREATE TYPE "UserStatus" AS ENUM ('ACTIVE', 'DEACTIVATED');
CREATE TYPE "ListingStatus" AS ENUM ('DRAFT', 'PENDING', 'APPROVED', 'REJECTED');
CREATE TYPE "EntityType" AS ENUM ('FOUNDER', 'COMPANY');

CREATE TABLE "User" (
  "id" TEXT PRIMARY KEY,
  "email" TEXT UNIQUE NOT NULL,
  "name" TEXT,
  "role" "UserRole" NOT NULL DEFAULT 'CONSUMER',
  "status" "UserStatus" NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL
);

CREATE TABLE "Founder" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "headline" TEXT,
  "location" TEXT,
  "industryTags" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "bio" TEXT,
  "links" JSONB,
  "createdById" TEXT NOT NULL,
  "updatedById" TEXT NOT NULL,
  "status" "ListingStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Founder_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id"),
  CONSTRAINT "Founder_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id")
);

CREATE TABLE "Company" (
  "id" TEXT PRIMARY KEY,
  "name" TEXT NOT NULL,
  "stage" TEXT,
  "industryTags" TEXT[] DEFAULT ARRAY[]::TEXT[],
  "location" TEXT,
  "website" TEXT,
  "description" TEXT,
  "createdById" TEXT NOT NULL,
  "updatedById" TEXT NOT NULL,
  "status" "ListingStatus" NOT NULL DEFAULT 'PENDING',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Company_createdById_fkey" FOREIGN KEY ("createdById") REFERENCES "User"("id"),
  CONSTRAINT "Company_updatedById_fkey" FOREIGN KEY ("updatedById") REFERENCES "User"("id")
);

CREATE TABLE "OwnershipClaim" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "entityType" "EntityType" NOT NULL,
  "entityId" TEXT NOT NULL,
  "verified" BOOLEAN NOT NULL DEFAULT false,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "OwnershipClaim_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id")
);

CREATE TABLE "ActivityLog" (
  "id" TEXT PRIMARY KEY,
  "userId" TEXT NOT NULL,
  "action" TEXT NOT NULL,
  "entityType" "EntityType",
  "entityId" TEXT,
  "metadata" JSONB,
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT "ActivityLog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id")
);

CREATE UNIQUE INDEX "OwnershipClaim_entityType_entityId_userId_key" ON "OwnershipClaim"("entityType", "entityId", "userId");
CREATE INDEX "Founder_updatedAt_idx" ON "Founder"("updatedAt");
CREATE INDEX "Founder_status_idx" ON "Founder"("status");
CREATE INDEX "Founder_location_idx" ON "Founder"("location");
CREATE INDEX "Company_updatedAt_idx" ON "Company"("updatedAt");
CREATE INDEX "Company_status_idx" ON "Company"("status");
CREATE INDEX "Company_location_idx" ON "Company"("location");
CREATE INDEX "OwnershipClaim_userId_idx" ON "OwnershipClaim"("userId");
CREATE INDEX "ActivityLog_userId_createdAt_idx" ON "ActivityLog"("userId", "createdAt");
CREATE INDEX "ActivityLog_action_idx" ON "ActivityLog"("action");
