import { useState } from "react";

export default function VoiceInput({ onTranscript }) {
  const [listening, setListening] = useState(false);

  const startListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      alert("Voice not supported. Please use Chrome.");
      return;
    }
    const recognition = new SR();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onresult = (e) => onTranscript(e.results[0][0].transcript);
    recognition.onerror = () => setListening(false);
    recognition.start();
  };

  return (
    <button
      onClick={startListening}
      title={listening ? "Listening..." : "Voice input"}
      className={`p-2 rounded-full border transition-all ${
        listening
          ? "bg-red-100 border-red-400 animate-pulse scale-110"
          : "bg-gray-100 border-gray-300 hover:bg-gray-200"
      }`}
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke={listening ? "#ef4444" : "currentColor"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
        <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
        <line x1="12" y1="19" x2="12" y2="23"/>
        <line x1="8" y1="23" x2="16" y2="23"/>
      </svg>
    </button>
  );
}