import { Injectable, InternalServerErrorException } from '@nestjs/common';
import OpenAI from 'openai';
import { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class LlmService {
  private client: OpenAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('OPENAI_API_KEY');
    if (!apiKey) throw new InternalServerErrorException('OPENAI_API_KEY is not set');

    this.client = new OpenAI({ apiKey });
  }

  async generateText(
    prompt: string,
    temperature = 0.7,
    systemPrompt?: string,
  ): Promise<string> {
    try {
      const messages: ChatCompletionMessageParam[] = [];
      if (systemPrompt) {
        messages.push({ role: 'system', content: systemPrompt });
      }
      messages.push({ role: 'user', content: prompt });

      const response = await this.client.chat.completions.create({
        model: this.configService.get<string>('OPENAI_MODEL') || 'gpt-3.5-turbo',
        messages,
        temperature,
      });

      return response.choices[0].message?.content || '';
    } catch (err) {
      console.error(err);
      throw new InternalServerErrorException('Failed to generate AI response');
    }
  }
}
