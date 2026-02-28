import { Controller, Post, Body, Get, Delete, Param, UseGuards, Request } from '@nestjs/common';
import { TelegramBotsService } from './telegram-bots.service';
import { CreateBotDto } from './dto/create-bot.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard) // Protect all routes in this controller with JWT auth and role-based access control
@Controller('bots')
export class TelegramBotsController {
  constructor(private readonly telegramBotsService: TelegramBotsService) {}
  
  @Roles('ADMIN')
  @Post('create')
  async create(@Request() req: any, @Body() createBotDto: CreateBotDto) {
    // req.user corresponds to the validated sub fetched by JwtStrategy
    return this.telegramBotsService.create(req.user.id, createBotDto);
  }

  @Roles('ADMIN')
  @Get('get_all_bots')
  async findAll(@Request() req: any) {
    return this.telegramBotsService.findAllByOwner(req.user.id);
  }

  @Roles('ADMIN')
  @Delete(':botId')
  async remove(@Request() req: any, @Param('botId') botId: string) {
    return this.telegramBotsService.remove(req.user.id, botId);
  }
}
