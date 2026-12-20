import { z } from 'zod';

/**
 * Convert a tool's Zod input schema into the JSON Schema advertised over MCP.
 * Uses the input view so defaulted fields stay optional for callers.
 */
export function toToolInputJsonSchema(schema: z.ZodType): Record<string, unknown> {
  return z.toJSONSchema(schema, { io: 'input', target: 'draft-7', unrepresentable: 'any' }) as Record<string, unknown>;
}
