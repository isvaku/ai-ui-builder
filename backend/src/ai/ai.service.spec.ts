import { ConfigService } from '@nestjs/config';
import { AiService } from './ai.service';

const mockConfig = {
  getOrThrow: () => 'test-key',
  get: (_key: string, defaultValue: string) => defaultValue ?? '',
} as unknown as ConfigService;

describe('AiService.parseResponse', () => {
  let service: AiService;

  beforeEach(() => {
    service = new AiService(mockConfig);
  });

  it('parses a valid code envelope', () => {
    const raw = JSON.stringify({
      type: 'code',
      message: 'Here is your landing page.',
      code: 'function GeneratedPage() { return <div /> }',
    });
    const result = service.parseResponse(raw);
    expect(result.message).toBe('Here is your landing page.');
    expect(result.code).toBe('function GeneratedPage() { return <div /> }');
  });

  it('parses a valid chat envelope and omits code', () => {
    const raw = JSON.stringify({ type: 'chat', message: 'Sure, I can help with that!' });
    const result = service.parseResponse(raw);
    expect(result.message).toBe('Sure, I can help with that!');
    expect(result.code).toBeUndefined();
  });

  it('falls back to raw string when JSON is malformed', () => {
    const raw = 'Here is your UI component — enjoy!';
    const result = service.parseResponse(raw);
    expect(result.message).toBe(raw);
    expect(result.code).toBeUndefined();
  });

  it('strips markdown code fences before parsing', () => {
    const envelope = JSON.stringify({
      type: 'code',
      message: 'Done.',
      code: 'function GeneratedPage() {}',
    });
    const raw = `\`\`\`json\n${envelope}\n\`\`\``;
    const result = service.parseResponse(raw);
    expect(result.message).toBe('Done.');
    expect(result.code).toBe('function GeneratedPage() {}');
  });
});
