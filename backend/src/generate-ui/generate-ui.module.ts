import { Module } from '@nestjs/common';
import { AiModule } from '../ai/ai.module';
import { DrizzleModule } from '../db/drizzle.module';
import { ConversationRepository } from './conversation.repository';
import { GenerateUiController } from './generate-ui.controller';
import { GenerateUiService } from './generate-ui.service';

@Module({
  imports: [DrizzleModule, AiModule],
  controllers: [GenerateUiController],
  providers: [GenerateUiService, ConversationRepository],
})
export class GenerateUiModule {}
