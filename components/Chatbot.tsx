'use client';

import dynamic from 'next/dynamic';

// Import dinámico con SSR desactivado
const BubbleChat = dynamic(() => import('flowise-embed-react').then(mod => mod.BubbleChat), {
    ssr: false,
});

export default function ChatbotStore() {
    try {
        return (
            <BubbleChat
                chatflowid={process.env.NEXT_PUBLIC_CHAT_FLOW_ID!}
                apiHost={process.env.NEXT_PUBLIC_CHATBOT_HOST!}
            />
        );
    } catch (error) {
        console.error("Error al cargar BubbleChat:", error);
        return <p>Error al cargar el chatbot</p>;
    }
}