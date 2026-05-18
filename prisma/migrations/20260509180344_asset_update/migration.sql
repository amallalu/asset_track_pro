-- AlterTable
ALTER TABLE "public"."Asset" ADD COLUMN     "purchaseDate" TIMESTAMP(3),
ADD COLUMN     "warrantyExpiry" TIMESTAMP(3),
ALTER COLUMN "status" SET DEFAULT 'AVAILABLE';
