import { tokenize, rehydrate, DetectedEntity } from "../tokenizer/engine";
import { StreamTokenBuffer } from "../tokenizer/stream";

const SPG_MODEL_ALIASES: Record<string, string> = {
  "spg-mini": "ministral-3b-2512",
  "spg mini": "ministral-3b-2512",
  "spg-pro": "ministral-8b-2512",
  "spg pro": "ministral-8b-2512",
  "spg-code": "codestral-2508",
  "spg code": "codestral-2508",
  "spg-max": "mistral-large-2512",
  "spg max": "mistral-large-2512",
  "gemma-4-26b-it": "gemma-4-26b-a4b-it",
};

/**
 * Normalizes SPG branded model aliases and generic OpenAI model names for the selected upstream provider.
 */
export function normalizeUpstreamModel(model: string | undefined, upstreamBaseUrl: string): string {
  let normalized = model || "gpt-4o";
  const lower = normalized.toLowerCase();

  if (SPG_MODEL_ALIASES[lower]) {
    normalized = SPG_MODEL_ALIASES[lower];
  }

  const postLower = normalized.toLowerCase();
  if (upstreamBaseUrl.includes("mistral.ai")) {
    if (!postLower || postLower.startsWith("gpt-") || postLower.startsWith("chatgpt") || postLower.startsWith("text-") || postLower === "openai") {
      return "ministral-8b-2512";
    }
  }

  if (upstreamBaseUrl.includes("groq.com")) {
    if (
      !postLower ||
      postLower.startsWith("gpt-") ||
      postLower.startsWith("chatgpt") ||
      postLower.startsWith("text-") ||
      postLower === "openai" ||
      postLower.includes("llama-3.3")
    ) {
      return "openai/gpt-oss-120b";
    }
  }

  return normalized;
}

/**
 * Normalizes upstream provider error text into an OpenAI-compatible error object.
 */
export function normalizeUpstreamError(errorBody: string, status: number): Record<string, any> {
  try {
    const parsed = JSON.parse(errorBody);
    if (parsed && parsed.error) {
      return parsed;
    }
    return {
      error: {
        message: parsed?.message || errorBody,
        type: parsed?.type || "upstream_error",
        code: parsed?.code || status,
      },
    };
  } catch {
    return {
      error: {
        message: errorBody,
        type: "upstream_error",
        code: status,
      },
    };
  }
}

/**
 * Intercepts and sanitizes all prompt messages (both single string and multimodal content arrays).
 */
export function sanitizeMessages(
  messages: any[],
  options: {
    customKeywords?: string[];
    mode?: "structural" | "fpe";
    categories?: string[];
  }
): {
  sanitizedMessages: any[];
  combinedTokenMap: Record<string, string>;
  entitiesDetected: DetectedEntity[];
  categoriesApplied: string[];
  totalEntities: number;
} {
  const combinedTokenMap: Record<string, string> = {};
  const entitiesDetected: DetectedEntity[] = [];
  const categoriesSet = new Set<string>();

  const sanitizedMessages = messages.map((msg) => {
    if (!msg || typeof msg !== "object") return msg;
    const cloned = { ...msg };

    if (typeof cloned.content === "string") {
      const result = tokenize(cloned.content, options);
      cloned.content = result.sanitizedText;
      Object.assign(combinedTokenMap, result.tokenMap);
      entitiesDetected.push(...result.entitiesDetected);
      result.categoriesApplied?.forEach((c) => categoriesSet.add(c));
    } else if (Array.isArray(cloned.content)) {
      cloned.content = cloned.content.map((part: any) => {
        if (part && part.type === "text" && typeof part.text === "string") {
          const result = tokenize(part.text, options);
          Object.assign(combinedTokenMap, result.tokenMap);
          entitiesDetected.push(...result.entitiesDetected);
          result.categoriesApplied?.forEach((c) => categoriesSet.add(c));
          return { ...part, text: result.sanitizedText };
        }
        return part;
      });
    }

    return cloned;
  });

  return {
    sanitizedMessages,
    combinedTokenMap,
    entitiesDetected,
    categoriesApplied: Array.from(categoriesSet),
    totalEntities: entitiesDetected.length,
  };
}

/**
 * Rehydrates a non-streaming OpenAI chat completion response payload in place.
 */
export function rehydrateCompletionResponse(responseData: any, tokenMap: Record<string, string>): void {
  if (!responseData || !Array.isArray(responseData.choices)) return;

  for (const choice of responseData.choices) {
    if (choice.message && typeof choice.message.content === "string") {
      choice.message.content = rehydrate(choice.message.content, tokenMap);
    }
    if (Array.isArray(choice.message?.tool_calls)) {
      for (const tc of choice.message.tool_calls) {
        if (tc.function?.arguments) {
          tc.function.arguments = rehydrate(tc.function.arguments, tokenMap);
        }
      }
    }
    if (choice.message?.function_call?.arguments) {
      choice.message.function_call.arguments = rehydrate(choice.message.function_call.arguments, tokenMap);
    }
  }
}

/**
 * Creates an SSE transform stream that decodes incoming chunks,
 * rehydrates synthetic tokens across chunk boundaries, and emits clean SSE events.
 */
export function createRehydratingSSEStream(
  upstreamStream: ReadableStream<Uint8Array>,
  tokenMap: Record<string, string>,
  requestedModel: string
): ReadableStream<Uint8Array> {
  const reader = upstreamStream.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const tokenBuffer = new StreamTokenBuffer(tokenMap);

  let sseLineBuffer = "";

  function emitFlushChunk(controller: ReadableStreamDefaultController, content: string) {
    const flushChunk = {
      id: `chatcmpl-${Date.now()}`,
      object: "chat.completion.chunk",
      created: Math.floor(Date.now() / 1000),
      model: requestedModel,
      choices: [{ index: 0, delta: { content }, finish_reason: null }],
    };
    controller.enqueue(encoder.encode(`data: ${JSON.stringify(flushChunk)}\n\n`));
  }

  function processLine(line: string, controller: ReadableStreamDefaultController) {
    const trimmed = line.trim();
    if (!trimmed) {
      controller.enqueue(encoder.encode("\n"));
      return;
    }

    if (trimmed === "data: [DONE]") {
      const leftover = tokenBuffer.flush();
      if (leftover) emitFlushChunk(controller, leftover);
      controller.enqueue(encoder.encode("data: [DONE]\n\n"));
      return;
    }

    if (trimmed.startsWith("data: ")) {
      try {
        const data = JSON.parse(trimmed.slice(6));
        if (Array.isArray(data.choices)) {
          for (const choice of data.choices) {
            if (choice.delta && typeof choice.delta.content === "string") {
              choice.delta.content = tokenBuffer.processChunk(choice.delta.content);
            }
            if (Array.isArray(choice.delta?.tool_calls)) {
              for (const tc of choice.delta.tool_calls) {
                if (tc.function?.arguments) {
                  tc.function.arguments = rehydrate(tc.function.arguments, tokenMap);
                }
              }
            }
          }
        }
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      } catch {
        controller.enqueue(encoder.encode(`${line}\n`));
      }
    } else {
      controller.enqueue(encoder.encode(`${line}\n`));
    }
  }

  return new ReadableStream({
    async start(controller) {
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            const leftover = tokenBuffer.flush();
            if (leftover) emitFlushChunk(controller, leftover);
            if (sseLineBuffer.trim().length > 0) {
              processLine(sseLineBuffer, controller);
            }
            controller.close();
            break;
          }

          sseLineBuffer += decoder.decode(value, { stream: true });
          const lines = sseLineBuffer.split(/\r?\n/);
          sseLineBuffer = lines.pop() || "";

          for (const line of lines) {
            processLine(line, controller);
          }
        }
      } catch (err) {
        controller.error(err);
      }
    },
    cancel() {
      reader.cancel();
    },
  });
}
