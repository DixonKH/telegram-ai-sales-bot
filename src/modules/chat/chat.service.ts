import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { LlmService } from '../../infrastructure/llm/llm.service';

@Injectable()
export class ChatService {
  constructor(
    private prisma: PrismaService,
    private llmService: LlmService,
  ) {}

  async sendMessage(botId: string, userId: string, message: string) {
    // 1. Check ownership
    const bot = await this.prisma.telegramBot.findUnique({ where: { id: botId } });
    if (!bot) throw new NotFoundException('Bot not found');
    if (bot.ownerId !== userId) throw new ForbiddenException('Access denied');

    // 2️⃣ TelegramUser topish yoki yaratish (TEST uchun ownerni customer sifatida ishlatyapmiz)
    let telegramUser = await this.prisma.telegramUser.findFirst({
      where: {
        botId,
        telegramId: userId,
      },
    });

    if (!telegramUser) {
      telegramUser = await this.prisma.telegramUser.create({
        data: {
          botId,
          telegramId: userId,
        },
      });
    }

    // 2. Upsert conversation (botId + userId)
    const conversation = await this.prisma.conversation.upsert({
      where: {
        botId_customerId: { botId, customerId: telegramUser.id },
      },
      create: {
        botId,
        customerId: telegramUser.id,
        messages: { create: [] },
      },
      update: {},
      include: { messages: true },
    });

    // 3. Save user message
    const userMessage = await this.prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'USER',
        content: message,
      },
    });

    // 4. Fetch AI settings for bot
    const aiSettings = await this.prisma.aISettings.findUnique({ where: { botId } });

    // 5. Generate AI response
    const aiText = await this.llmService.generateText(
      message,
      aiSettings?.temperature,
      aiSettings?.systemPrompt,
    );

    const aiMessage = await this.prisma.message.create({
      data: {
        conversationId: conversation.id,
        role: 'BOT',
        content: aiText,
      },
    });

    return {
      conversationId: conversation.id,
      messages: [userMessage, aiMessage],
    };
  }

  async getConversations(botId: string, userId: string) {
  return this.prisma.conversation.findMany({
    where: {
      botId,
      bot: {
        ownerId: userId, // RBAC check
      },
    },
    include: {
      messages: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}
}