// src/components/ChatbotToy.jsx
import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

export default function ChatbotToy() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "🤖 Hi! I'm your AI assistant. Ask me anything!" },
  ]);
  const [input, setInput] = useState("");
  const messagesRef = useRef(null);

  useEffect(() => {
    // auto-scroll to bottom when messages change
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { sender: "user", text: input }]);
    setInput("");

    // Simulated bot response
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "✨ I’m still learning, but I’ll always try to help!" },
      ]);
    }, 900);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Container placed fixed bottom-right */}
      <div className="fixed right-6 bottom-6 z-50">
        {/* Toy button (shaking when closed) */}
        {!open ? (
          <button
            aria-label="Open chat"
            className="w-18 h-18 md:w-20 md:h-20 rounded-full overflow-hidden shadow-[0_12px_30px_rgba(37,99,235,0.15)] focus:outline-none focus:ring-2 focus:ring-blue-400"
            onClick={() => setOpen(true)}
          >
            <img
              src="/HERB.jpg"
              alt="AI Toy"
              className="w-full h-full object-cover animate-toy-shake"
              draggable={false}
            />
          </button>
        ) : (
          // when open, show a smaller static toy as part of the controls
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="w-14 h-14 rounded-full overflow-hidden shadow-sm"
            >
              <img src="/toy.png" alt="AI Toy" className="w-full h-full object-cover" draggable={false} />
            </button>
          </div>
        )}
      </div>

      {/* Chat window positioned above toy */}
      {open && (
        <div className="fixed right-6 bottom-28 z-60">
          <div className="w-96 h-[520px] bg-white/80 backdrop-blur-md rounded-2xl shadow-2xl border border-white/40 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-blue-600 to-violet-600 text-white">
              <img src="/toy.png" alt="AI Toy" className="w-11 h-11 rounded-full object-cover border-2 border-white/20" />
              <div className="flex-1">
                <div className="font-semibold text-sm md:text-base">AI Buddy 🤖</div>
                <div className="text-xs opacity-90">Here to help — type your question below</div>
              </div>
              <button
                className="p-1 rounded-md hover:bg-white/10 focus:outline-none"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Animated mini face (optional) */}
            <div className="flex justify-center py-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center shadow-md">
                <img src="/toy.png" alt="mini toy" className="w-10 h-10 rounded-full object-cover" />
              </div>
            </div>

            {/* Messages */}
            <div
              ref={messagesRef}
              className="flex-1 px-4 py-2 overflow-y-auto space-y-3"
              role="log"
              aria-live="polite"
            >
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[75%] px-3 py-2 rounded-2xl break-words ${
                    m.sender === "bot"
                      ? "bg-gray-100 text-gray-900 self-start"
                      : "bg-gradient-to-r from-blue-500 to-violet-600 text-white self-end ml-auto"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/30 bg-white/90">
              <div className="flex gap-3 items-center">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  rows={1}
                  placeholder="Type your question..."
                  className="resize-none flex-1 px-3 py-2 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300 text-sm"
                />
                <button
                  onClick={handleSend}
                  className="px-4 py-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-sm shadow-sm hover:opacity-95"
                  aria-label="Send"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
