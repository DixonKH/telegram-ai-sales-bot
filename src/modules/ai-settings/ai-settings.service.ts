import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { UpdateAiSettingsDto } from './dto/update-ai-settings.dto';
import { CreateAiSettingsDto } from './dto/create-ai-settings.dto';

@Injectable()
export class AiSettingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(botId: string, data: CreateAiSettingsDto) {
    // Check if AI settings already exist for this bot
    const existing = await this.prisma.aISettings.findUnique({
      where: { botId },
    });

    if (existing) {
      throw new ForbiddenException('AI settings for this bot already exist');
    }

    return this.prisma.aISettings.create({
      data: {
        botId,
        systemPrompt: data.systemPrompt,
        temperature: data.temperature ?? 0.7,
      },
    });
  }

  async update(botId: string, data: UpdateAiSettingsDto) {
    const existing = await this.prisma.aISettings.findUnique({ where: { botId } });
    if (!existing) {
      throw new NotFoundException('AI settings not found for this bot');
    }

    return this.prisma.aISettings.update({
      where: { botId },
      data: {
        systemPrompt: data.systemPrompt,
        temperature: data.temperature ?? existing.temperature,
      },
    });
  }

  async findByBot(botId: string) {
    const settings = await this.prisma.aISettings.findUnique({ where: { botId } });
    if (!settings) {
      throw new NotFoundException('AI settings not found for this bot');
    }
    return settings;
  }
}
