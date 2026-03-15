-- AlterTable
ALTER TABLE "User" ADD COLUMN     "credits" INTEGER NOT NULL DEFAULT 100;

-- CreateTable
CREATE TABLE "InterviewIQInterview" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "mode" TEXT NOT NULL,
    "resumeText" TEXT,
    "questions" JSONB,
    "finalScore" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'Incompleted',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InterviewIQInterview_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "InterviewIQPayment" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "planId" TEXT,
    "amount" INTEGER,
    "credits" INTEGER,
    "razorpayOrderId" TEXT,
    "razorpayPaymentId" TEXT,
    "status" TEXT NOT NULL DEFAULT 'created',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "InterviewIQPayment_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "InterviewIQInterview_userId_idx" ON "InterviewIQInterview"("userId");

-- CreateIndex
CREATE INDEX "InterviewIQInterview_status_idx" ON "InterviewIQInterview"("status");

-- CreateIndex
CREATE INDEX "InterviewIQInterview_createdAt_idx" ON "InterviewIQInterview"("createdAt");

-- CreateIndex
CREATE INDEX "InterviewIQPayment_userId_idx" ON "InterviewIQPayment"("userId");

-- CreateIndex
CREATE INDEX "InterviewIQPayment_razorpayOrderId_idx" ON "InterviewIQPayment"("razorpayOrderId");

-- CreateIndex
CREATE INDEX "InterviewIQPayment_status_idx" ON "InterviewIQPayment"("status");

-- AddForeignKey
ALTER TABLE "InterviewIQInterview" ADD CONSTRAINT "InterviewIQInterview_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "InterviewIQPayment" ADD CONSTRAINT "InterviewIQPayment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
