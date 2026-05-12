import { Subject } from 'rxjs';
import { AiService } from '../ai/ai.service';
import { ConversationRepository } from './conversation.repository';
import { GenerateUiService } from './generate-ui.service';

describe('GenerateUiService.getStream', () => {
  let service: GenerateUiService;

  beforeEach(() => {
    service = new GenerateUiService({} as AiService, {} as ConversationRepository);
  });

  it('replays all buffered chunks to a late subscriber', (done) => {
    const id = 'test-conversation-id';
    // Simulate a completed generation: buffer is fully populated before getStream is called
    (service as any).sseBuffers.set(id, {
      chunks: ['Hello', ', ', 'world'],
      done: true,
      subject: new Subject<string>(),
    });

    const received: unknown[] = [];
    service.getStream(id).subscribe({
      next: (event) => received.push(event.data),
      complete: () => {
        expect(received).toHaveLength(4); // 3 chunks + done
        expect(received[0]).toEqual({ type: 'chunk', content: 'Hello' });
        expect(received[1]).toEqual({ type: 'chunk', content: ', ' });
        expect(received[2]).toEqual({ type: 'chunk', content: 'world' });
        expect(received[3]).toEqual({ type: 'done' });
        done();
      },
    });
  });

  it('emits an error event and completes for an unknown stream id', (done) => {
    const received: unknown[] = [];
    service.getStream('no-such-id').subscribe({
      next: (event) => received.push(event.data),
      complete: () => {
        expect(received).toHaveLength(1);
        expect(received[0]).toEqual({ type: 'error', message: 'Stream not found' });
        done();
      },
    });
  });
});
