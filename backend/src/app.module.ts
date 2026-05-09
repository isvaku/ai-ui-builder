import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './db/drizzle.module';
import { AiModule } from './ai/ai.module';
import { GenerateUiModule } from './generate-ui/generate-ui.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DrizzleModule,
    AiModule,
    GenerateUiModule,
  ],
})
export class AppModule {}
