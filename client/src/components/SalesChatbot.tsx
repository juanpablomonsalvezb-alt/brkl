import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, MessageCircle, User } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScrollArea } from "./ui/scroll-area";
import { cn } from "@/lib/utils";

const NAVY = "#0A192F";
const CYAN = "#0284C7";
const CYAN_DARK = "#0369A1";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
}

const WELCOME_MESSAGE =
  "Hola, soy el asistente de Barkley Instituto. Puedo responderte sobre Exámenes Libres MINEDUC, el aula Vórtice, Ruta PAES, aranceles y derecho a retracto. ¿Qué te gustaría saber?";

const SUGGESTIONS_INICIALES = [
  "¿Cómo funcionan los Exámenes Libres MINEDUC?",
  "¿El certificado sirve para la PAES y la universidad?",
  "¿Cuánto cuesta el año y cómo funciona el retracto?",
  "¿Sirve para estudiantes con TDAH o TEA?",
];

// Las respuestas traen enlaces, correos y **negritas**: se muestran como tales, sin insertar HTML.
function conFormato(texto: string) {
  return texto.split(/(\*\*[^*\n]+\*\*|https?:\/\/[^\s)*]*[^\s)*.,;:!?]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g).map((parte, i) => {
    if (i % 2 === 0) return parte;
    if (parte.startsWith("**")) return <strong key={i}>{parte.slice(2, -2)}</strong>;
    const correo = !parte.startsWith("http");
    return (
      <a key={i} href={correo ? `mailto:${parte}` : parte} className="font-semibold underline [overflow-wrap:anywhere]" style={{ color: CYAN_DARK }}>
        {correo ? parte : parte.replace(/^https?:\/\/(www\.)?/, "")}
      </a>
    );
  });
}

const EVENTO_ABRIR = "barkley:abrir-chat";

// Abre el chat desde otro elemento (en móvil, la barra de reserva reemplaza la burbuja).
export function abrirChat() {
  window.dispatchEvent(new Event(EVENTO_ABRIR));
}

export default function SalesChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    const abrir = () => setIsOpen(true);
    window.addEventListener(EVENTO_ABRIR, abrir);
    return () => window.removeEventListener(EVENTO_ABRIR, abrir);
  }, []);
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", text: WELCOME_MESSAGE, sender: "bot" },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const finRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (messages.length > 1) finRef.current?.scrollIntoView({ block: "nearest" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && inputRef.current) inputRef.current.focus();
  }, [isOpen]);

  const handleSendMessage = async (text?: string) => {
    const messageText = (text ?? inputValue).trim();
    if (!messageText || isTyping) return;

    const userMessage: Message = { id: `${Date.now()}-u`, text: messageText, sender: "user" };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setInputValue("");
    setIsTyping(true);

    try {
      const history = nextMessages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.sender === "user" ? "user" : "assistant", content: m.text }));

      const response = await fetch("/api/chat/sales", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageText, history: history.slice(0, -1) }),
      });

      const data = await response.json();
      const botMessage: Message = {
        id: `${Date.now()}-b`,
        text: data.response || "No pude responder eso. Escríbenos a notificaciones@barkleyinstituto.cl.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          text: "Tuve un problema para responder. Escríbenos a notificaciones@barkleyinstituto.cl y te ayudamos directo.",
          sender: "bot",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="bk-chat-burbuja fixed right-4 z-50"
            style={{ bottom: "calc(1rem + env(safe-area-inset-bottom, 0px))" }}
          >
            <Button
              onClick={() => setIsOpen(true)}
              aria-label="Abrir asistente de Barkley Instituto"
              className="h-12 w-12 rounded-full transition-transform hover:scale-105 active:scale-95"
              style={{ background: "rgba(10,25,47,0.95)", border: "1.5px solid rgba(56,189,248,0.55)", boxShadow: "0 10px 28px rgba(10,25,47,0.34)" }}
            >
              <MessageCircle className="w-[19px] h-[19px] text-white" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.94 }}
            transition={{ type: "spring", damping: 26, stiffness: 320 }}
            className="fixed right-6 w-[380px] max-w-[calc(100vw-32px)] bg-white rounded-2xl overflow-hidden z-50 flex flex-col border border-[#CFDCEB]"
            style={{ bottom: "calc(1.5rem + var(--cta-bar, 0px))", height: "min(560px, calc(100dvh - 3rem - var(--cta-bar, 0px)))", boxShadow: "0 24px 64px rgba(10,25,47,0.28)" }}
          >
            <div className="p-4 flex items-center justify-between" style={{ background: NAVY }}>
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center font-extrabold text-white"
                  style={{ background: "rgba(2,132,199,0.22)", border: `1.5px solid ${CYAN}` }}
                >
                  BK
                </div>
                <div>
                  <h3 className="font-bold text-white text-[15px] leading-tight">Barkley Instituto</h3>
                  <p className="text-xs text-sky-200/90">Asistente de Admisión 2027</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                aria-label="Cerrar chat"
                className="text-white hover:bg-white/10 h-8 w-8"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn("flex gap-2", message.sender === "user" ? "justify-end" : "justify-start")}
                  >
                    {message.sender === "bot" && (
                      <div
                        className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0 text-[10px] font-extrabold text-white mt-0.5"
                        style={{ background: NAVY }}
                      >
                        BK
                      </div>
                    )}
                    <div
                      className={cn(
                        "rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed max-w-[80%] whitespace-pre-line",
                        message.sender === "user" ? "text-white rounded-tr-sm" : "bg-slate-100 text-slate-800 rounded-tl-sm",
                      )}
                      style={message.sender === "user" ? { background: NAVY } : undefined}
                    >
                      {message.sender === "bot" ? conFormato(message.text) : message.text}
                    </div>
                    {message.sender === "user" && (
                      <div className="w-7 h-7 rounded-full bg-slate-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <User className="w-4 h-4 text-slate-600" />
                      </div>
                    )}
                  </div>
                ))}

                {messages.length === 1 && (
                  <div className="flex flex-wrap gap-2 pl-9">
                    {SUGGESTIONS_INICIALES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => handleSendMessage(s)}
                        className="text-left text-xs px-3 py-1.5 rounded-full border transition-colors hover:bg-[#E9F0F8]"
                        style={{ borderColor: "#CFDCEB", color: NAVY, background: "#F5F8FC" }}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                )}

                {isTyping && (
                  <div className="flex gap-2 items-center">
                    <div className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-extrabold text-white" style={{ background: NAVY }}>
                      BK
                    </div>
                    <div className="bg-slate-100 rounded-2xl px-4 py-3 rounded-tl-sm flex gap-1">
                      {[0, 0.15, 0.3].map((delay) => (
                        <motion.div
                          key={delay}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "#9aa5b1" }}
                          animate={{ y: [0, -4, 0] }}
                          transition={{ repeat: Infinity, duration: 0.7, delay }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div ref={finRef} />
              </div>
            </ScrollArea>

            <div className="p-3 border-t border-slate-200">
              <div className="flex gap-2">
                <Input
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Escribe tu pregunta..."
                  className="flex-1"
                  maxLength={2000}
                />
                <Button
                  onClick={() => handleSendMessage()}
                  disabled={!inputValue.trim() || isTyping}
                  style={{ background: CYAN }}
                  className="text-white hover:opacity-90"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[11px] text-slate-500 mt-2 text-center">
                Información oficial de Barkley Instituto ·{" "}
                <a href="/admision#inscripcion" style={{ color: CYAN_DARK }} className="font-semibold underline">
                  Postular 2027
                </a>{" "}
                ·{" "}
                <a href="mailto:notificaciones@barkleyinstituto.cl" style={{ color: NAVY }} className="underline">
                  Correo directo
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
