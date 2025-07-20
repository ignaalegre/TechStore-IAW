// lib/truncateChatHistory.ts
import { encoding_for_model } from "tiktoken";
import { TiktokenModel } from "tiktoken";
export function truncateChatHistoryByTokenCount(
    history: { role: "user" | "assistant"; content: string }[],
    model: TiktokenModel,
    maxTokens: number
): { role: "user" | "assistant"; content: string }[] {
    const enc = encoding_for_model(model);
    let totalTokens = 0;

    // Empezamos de atrás para adelante (mensajes más nuevos)
    const reversed = [...history].reverse();
    const trimmed: typeof history = [];

    for (const message of reversed) {
        const messageTokens = enc.encode(message.content).length + 4; // +4 tokens estimados por estructura del mensaje
        if (totalTokens + messageTokens > maxTokens) break;

        trimmed.unshift(message); // agregamos al principio
        totalTokens += messageTokens;
    }

    enc.free(); // liberamos memoria
    return trimmed;
}
