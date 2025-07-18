'use server'

export type ChatbotResponse = {
  text: string;
  question: string;
  chatId: string;
  chatMessageId: string;
  isStreamValid: boolean;
  sessionId: string;
  memoryType: string;
};

export async function query(data: { question: string }): Promise<{
  success: boolean
  text?: string
  error?: string
  rawResponse?: ChatbotResponse
}> {
  try {
    const response = await fetch(`${process.env.FLOWISE_CHATBOT_ENDPOINT}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.FLOWISE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error("Error al consultar la API:", response.statusText, errorText)
      throw new Error(`Failed to query chatbot: ${response.statusText} - ${errorText}`)
    }

    const result: ChatbotResponse = await response.json()
    console.log("Chatbot response:", result)
    return { success: true, text: result.text, rawResponse: result }
  } catch (error: any) {
    console.error("Error in server action:", error)
    return { success: false, error: error.message || "An unknown error occurred" }
  }
}