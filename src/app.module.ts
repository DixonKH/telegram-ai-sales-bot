import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { LlmModule } from './infrastructure/llm/llm.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TelegramBotsModule } from './modules/telegram-bots/telegram-bots.module';
import { AiSettingsModule } from './modules/ai-settings/ai-settings.module';
import { ChatModule } from './modules/chat/chat.module';
import { ProductsModule } from './modules/products/products.module';
import { OrdersModule } from './modules/orders/orders.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    LlmModule,
    AuthModule,
    UsersModule,
    TelegramBotsModule,
    AiSettingsModule,
    ChatModule,
    ProductsModule,
    OrdersModule
  ],
})
export class AppModule {}
