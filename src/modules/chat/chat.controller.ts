import { Controller, Post, Body, Param, UseGuards, Request, Get } from '@nestjs/common';
import { ChatService } from './chat.service';
import { CreateMessageDto } from './dto/create-message.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('chat')
export class ChatController {
  constructor(private chatService: ChatService) {}

  // User botga xabar yuboradi
  @Post(':botId/message')
  async sendMessage(
    @Request() req: any,
    @Param('botId') botId: string,
    @Body() dto: CreateMessageDto,
  ) {
    return this.chatService.sendMessage(botId, req.user.id, dto.content!);
  }

  // Conversationlarni ko'rish
  @Get(':botId/conversations')
  async getConversations(@Request() req: any, @Param('botId') botId: string) {
    return this.chatService.getConversations(botId, req.user.id);
  }
}
