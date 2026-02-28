import { Module } from '@nestjs/common';
import { AiSettingsService } from './ai-settings.service';
import { AiSettingsController } from './ai-settings.controller';
import { PrismaService } from 'src/core/database/prisma.service';

@Module({
  controllers: [AiSettingsController],
  providers: [AiSettingsService, PrismaService],
  exports: [AiSettingsService],
})
export class AiSettingsModule {}
