// lib/truncateChatHistory.ts
import { encodeChat } from "gpt-tokenizer";

type ChatMessage = {
    role: "user" | "assistant";
    content: string;
};

export function truncateChatHistoryByTokenCount(
    history: ChatMessage[],
    maxTokens: number
): ChatMessage[] {
    let totalTokens = 0;
    const reversed = [...history].reverse();
    const trimmed: ChatMessage[] = [];

    for (const message of reversed) {
        // Encode de a un mensaje como array, para contar tokens incrementales
        const partialChat = [message];
        const tokenCount = encodeChat(partialChat, "gpt-4o-mini").length;

        if (totalTokens + tokenCount > maxTokens) break;

        trimmed.unshift(message); // Agrega al comienzo
        totalTokens += tokenCount;
    }

    return trimmed;
}

