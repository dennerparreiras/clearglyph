/**
 * Typed same-origin API client. Components never call `fetch`.
 */

import { z } from 'zod';

const problemSchema = z.object({
  code: z.string(),
  title: z.string(),
  detail: z.string(),
  correlationId: z.string().optional(),
  unsupportedCodePoints: z.array(z.string()).optional(),
});

export type ProblemDetails = z.infer<typeof problemSchema>;

export class ApiClientError extends Error {
  public readonly problem: ProblemDetails | null;
  public readonly status: number;

  public constructor(message: string, status: number, problem: ProblemDetails | null) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.problem = problem;
  }
}

export type ExportRequestBody = Readonly<{
  text: string;
  filenameBase: string;
  locale: 'en' | 'pt-BR' | 'es';
  options?: Readonly<{ title?: string | null; pageSize?: 'A4' | 'Letter' }>;
}>;

/**
 * POST a document export and return the blob plus filename hint.
 *
 * @param path - `/api/exports/docx` or `/api/exports/pdf`.
 * @param body - Strict JSON body. Only current text is sent.
 * @param signal - Abort signal for timeout/cancel.
 * @returns Generated file blob.
 * @throws {@link ApiClientError} For problem-details responses.
 */
export async function postExport(
  path: '/api/exports/docx' | '/api/exports/pdf',
  body: ExportRequestBody,
  signal: AbortSignal,
): Promise<Blob> {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/octet-stream, application/problem+json',
    },
    body: JSON.stringify(body),
    signal,
    cache: 'no-store',
  });
  if (!response.ok) {
    const json: unknown = await response.json().catch(() => null);
    const parsed = problemSchema.safeParse(json);
    throw new ApiClientError('Export failed', response.status, parsed.success ? parsed.data : null);
  }
  return response.blob();
}
