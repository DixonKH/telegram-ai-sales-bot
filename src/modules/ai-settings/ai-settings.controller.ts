import { Controller, Post, Body, Patch, Param, Get, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { AiSettingsService } from './ai-settings.service';
import { CreateAiSettingsDto } from './dto/create-ai-settings.dto';
import { UpdateAiSettingsDto } from './dto/update-ai-settings.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('ai-settings')
export class AiSettingsController {
  constructor(private readonly aiSettingsService: AiSettingsService) {}

  @Post(':botId')
  async create(@Request() req: any, @Param('botId') botId: string, @Body() dto: CreateAiSettingsDto) {
    // Only bot owner or admin can create settings
    if (req.user.role !== 'ADMIN') {
      throw new ForbiddenException('Only admin can create AI settings');
    }
    return this.aiSettingsService.create(botId, dto);
  }

  @Patch(':botId')
  async update(@Request() req: any, @Param('botId') botId: string, @Body() dto: UpdateAiSettingsDto) {
    if (req.user.role !== 'ADMIN') {
      throw new ForbiddenException('Only admin can update AI settings');
    }
    return this.aiSettingsService.update(botId, dto);
  }

  @Get(':botId')
  async findByBot(@Param('botId') botId: string) {
    return this.aiSettingsService.findByBot(botId);
  }
}
