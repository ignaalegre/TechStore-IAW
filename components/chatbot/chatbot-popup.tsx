"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { MessageCircle } from "lucide-react";
import { Chat } from "./chat";
import { Message } from "./chat";

export function ChatbotPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 mr-1 right-4 rounded-full p-4 shadow-lg z-50 size-12"
        size="icon"
        aria-label="Open chatbot"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent
          forceMount // Para que no se monte/desmonte al abrir/cerrar
          className="fixed bottom-4 right-4 w-[calc(100vw-2rem)] max-w-md h-[calc(100vh-8rem)] md:h-[600px] p-0 flex flex-col rounded-lg shadow-xl animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:slide-out-to-bottom-full data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-bottom-full data-[state=open]:slide-in-from-right-full"
        >
          <DialogHeader className="p-4 border-b ">
            <DialogTitle className="text-muted-foreground">
              Asistente Virtual TechStore
            </DialogTitle>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto">
            {<Chat messages={messages} setMessages={setMessages} />}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
