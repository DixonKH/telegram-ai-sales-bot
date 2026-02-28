import { IsString, IsOptional, IsNumber, Min, Max } from 'class-validator';

export class CreateAiSettingsDto {
  @IsString()
  systemPrompt!: string;

  @IsOptional()
  @IsNumber()
  @Min(0)
  @Max(1)
  temperature?: number;
}