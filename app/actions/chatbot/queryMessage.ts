'use server'

export async function query(data: { question: string }) {
    const response = await fetch(
        `${process.env.FLOWISE_CHATBOT_ENDPOINT}`,
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.FLOWISE_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data),
        }
    );

    if (!response.ok) {
        console.error("Error al consultar la API:", response.statusText);
        throw new Error("Fallo la consulta");
    }

    const result = await response.json();
    return result;
}