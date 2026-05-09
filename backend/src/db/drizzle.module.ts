import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

export const DRIZZLE = Symbol('DRIZZLE');

function createDb(url: string) {
  return drizzle(postgres(url), { schema });
}

export type DrizzleDB = ReturnType<typeof createDb>;

@Module({
  providers: [
    {
      provide: DRIZZLE,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => {
        return createDb(config.getOrThrow<string>('DATABASE_URL'));
      },
    },
  ],
  exports: [DRIZZLE],
})
export class DrizzleModule {}
