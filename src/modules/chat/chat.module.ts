import { Module } from '@nestjs/common';
import { ChatService } from './chat.service';
import { ChatController } from './chat.controller';
import { PrismaModule } from 'src/core/database/prisma.module';
import { LlmModule } from 'src/infrastructure/llm/llm.module';

@Module({
  imports: [PrismaModule, LlmModule],
  controllers: [ChatController],
  providers: [ChatService],
})
export class ChatModule {}
