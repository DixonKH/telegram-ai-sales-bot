import { PartialType } from '@nestjs/mapped-types';
import { CreateAiSettingsDto } from './create-ai-settings.dto';

export class UpdateAiSettingsDto extends PartialType(CreateAiSettingsDto) {}