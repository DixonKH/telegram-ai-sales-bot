import { Injectable, ConflictException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { CreateBotDto } from './dto/create-bot.dto';

@Injectable()
export class TelegramBotsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(ownerId: string, createBotDto: CreateBotDto) {
    // 1. Token must be unique globally across the platform
    const existingBot = await this.prisma.telegramBot.findUnique({
      where: { token: createBotDto.token },
    });

    if (existingBot) {
      throw new ConflictException('A bot with this token already exists');
    }

    return this.prisma.telegramBot.create({
      data: {
        name: createBotDto.name,
        token: createBotDto.token,
        ownerId,
      },
    });
  }

  async findAllByOwner(ownerId: string) {
    // 2. Returns only bots where ownerId = current user.id
    return this.prisma.telegramBot.findMany({
      where: { ownerId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async remove(ownerId: string, botId: string) {
    // 3. Only owner can delete. First, assert existence and ownership.
    const bot = await this.prisma.telegramBot.findUnique({
      where: { id: botId },
    });

    if (!bot) {
      throw new NotFoundException(`Bot with ID ${botId} not found`);
    }

    if (bot.ownerId !== ownerId) {
      throw new ForbiddenException('You are not allowed to delete this bot');
    }

    // Pass verification, delete safely
    return this.prisma.telegramBot.delete({
      where: { id: botId },
    });
  }
}
