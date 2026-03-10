-- DropForeignKey
ALTER TABLE "AISettings" DROP CONSTRAINT "AISettings_botId_fkey";

-- AddForeignKey
ALTER TABLE "AISettings" ADD CONSTRAINT "AISettings_botId_fkey" FOREIGN KEY ("botId") REFERENCES "TelegramBot"("id") ON DELETE CASCADE ON UPDATE CASCADE;
