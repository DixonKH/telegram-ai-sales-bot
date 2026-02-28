/*
  Warnings:

  - A unique constraint covering the columns `[botId,customerId]` on the table `Conversation` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Conversation_botId_customerId_key" ON "Conversation"("botId", "customerId");
