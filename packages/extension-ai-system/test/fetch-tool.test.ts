import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchTool } from '../src/runtime/tools/fetch-tool';

describe('fetchTool', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('rejects non-http urls', async () => {
    await expect(
      fetchTool.run({ url: 'file:///etc/passwd' }, { sessionId: 's', role: 'build' }),
    ).rejects.toThrow(/http/i);
  });

  it('returns truncated text body for markdown responses', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => {
        const body = '# Hello\n\n' + 'x'.repeat(200);
        return new Response(body, {
          status: 200,
          headers: { 'content-type': 'text/markdown; charset=utf-8' },
        });
      }),
    );

    const output = (await fetchTool.run(
      { url: 'https://example.com/doc.md', max_chars: 20 },
      { sessionId: 's', role: 'build' },
    )) as { body: string; truncated: boolean; status: number };
    expect(output.status).toBe(200);
    expect(output.truncated).toBe(true);
    expect(output.body.length).toBe(20);
    expect(output.body.startsWith('# Hello')).toBe(true);
  });
});
