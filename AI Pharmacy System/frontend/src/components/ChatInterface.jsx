import { useState, useRef, useEffect } from "react";
import axios from "axios";
import VoiceInput from "./VoiceInput";

const API = "http://localhost:8080";

const QUICK_PROMPTS = [
  "What medicines do you have?",
  "Check my refills",
  "I need Paracetamol 2 strips",
  "Order Omeprazole 30 tablets",
];

function TypingDots() {
  return (
    <div className="msg bot">
      <div className="msg-avatar bot-avatar">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
        </svg>
      </div>
      <div className="msg-bubble bot-bubble typing-bubble">
        <span className="dot" /><span className="dot" /><span className="dot" />
      </div>
    </div>
  );
}

export default function ChatInterface({ customerName }) {
  const [messages, setMessages] = useState([
    {
      role: "bot",
      text: `Hi ${customerName}! I'm PharmBot 💊 How can I help you today? You can ask me to order medicines, check stock, or I'll remind you about refills!`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    setMessages([{
      role: "bot",
      text: `Hi ${customerName}! I'm PharmBot 💊 How can I help you today?`,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    }]);
  }, [customerName]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");

    const userMsg = {
      role: "user",
      text: msg,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);

    try {
      const { data } = await axios.post(`${API}/chat`, {
        message: msg,
        customer_name: customerName,
        voice: false,
      });
      setMessages(prev => [...prev, {
        role: "bot",
        text: data.response || "Got it! Processing your request.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }]);
    } catch {
      setMessages(prev => [...prev, {
        role: "bot",
        text: "⚠️ Backend not reachable. Make sure Spring Boot is running on port 8080.",
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        error: true,
      }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-wrap">
      {/* Message list */}
      <div className="chat-messages">
        {messages.map((m, i) => (
          <div key={i} className={`msg ${m.role}`}>
            {m.role === "bot" && (
              <div className="msg-avatar bot-avatar">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                </svg>
              </div>
            )}
            <div className={`msg-bubble ${m.role === "user" ? "user-bubble" : m.error ? "error-bubble" : "bot-bubble"}`}>
              <p>{m.text}</p>
              <span className="msg-time">{m.time}</span>
            </div>
            {m.role === "user" && (
              <div className="msg-avatar user-avatar">
                {customerName[0]}
              </div>
            )}
          </div>
        ))}
        {loading && <TypingDots />}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="quick-row">
        {QUICK_PROMPTS.map(q => (
          <button key={q} className="quick-chip" onClick={() => send(q)}>
            {q}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="input-row">
        <input
          className="chat-input"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && send()}
          placeholder="Type your order... e.g. 'I need Aspirin 10 tablets'"
          disabled={loading}
        />
        <VoiceInput onTranscript={(t) => send(t)} />
        <button className="send-btn" onClick={() => send()} disabled={loading || !input.trim()}>
          {loading
            ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
            : <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          }
        </button>
      </div>
    </div>
  );
}