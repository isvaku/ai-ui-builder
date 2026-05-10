import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import { SEED_CONVERSATIONS } from './seed-data';

async function seed() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error('DATABASE_URL is not set — copy .env.example to .env and fill it in.');

  const client = postgres(url);
  const db = drizzle(client, { schema });

  const existing = await db.select().from(schema.conversations).limit(1);
  if (existing.length > 0) {
    console.log('Database already has data — skipping seed. Delete conversations to re-seed.');
    await client.end();
    process.exit(0);
  }

  for (const item of SEED_CONVERSATIONS) {
    const [conv] = await db
      .insert(schema.conversations)
      .values({ title: item.title.slice(0, 60) })
      .returning();

    await db.insert(schema.messages).values([
      { conversationId: conv.id, role: 'user', content: item.prompt },
      { conversationId: conv.id, role: 'assistant', content: item.message, generatedCode: item.code },
    ]);
  }

  console.log('Seeded ' + SEED_CONVERSATIONS.length + ' conversations.');
  await client.end();
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
